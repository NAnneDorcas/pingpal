import assert from "node:assert/strict";
import { Console } from "node:console";
import { setTimeout as delay } from "node:timers/promises";
import { spawn } from "node:child_process";
import process from "node:process";

const logger = new Console({ stdout: process.stdout, stderr: process.stderr });
const container = "supabase_db_pingpal";
const alpha = "10000000-0000-0000-0000-000000000001";
const beta = "10000000-0000-0000-0000-000000000002";
const gamma = "10000000-0000-0000-0000-000000000003";
const seededConversation = "20000000-0000-0000-0000-000000000001";

function runDocker(args, { appName } = {}) {
  return new Promise((resolve, reject) => {
    const dockerArgs = ["exec"];
    if (appName) dockerArgs.push("-e", `PGAPPNAME=${appName}`);
    dockerArgs.push(
      container,
      "psql",
      "-X",
      "-q",
      "-A",
      "-t",
      "-v",
      "ON_ERROR_STOP=1",
      "-U",
      "postgres",
      "-d",
      "postgres",
      "-c",
      args,
    );

    const child = spawn("docker", dockerArgs, { windowsHide: true });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.setEncoding("utf8").on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

async function admin(sql) {
  const result = await runDocker(sql);
  assert.equal(result.code, 0, result.stderr || result.stdout);
  return result.stdout.trim();
}

function authenticatedSql(userId, body, { pauseMs = 0 } = {}) {
  const pause = pauseMs > 0 ? `select pg_sleep(${pauseMs / 1000});` : "";
  return `begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '${userId}', true);
select 'PID=' || pg_backend_pid();
${pause}
${body};
commit;`;
}

function backendPid(result) {
  const match = result.stdout.match(/PID=(\d+)/);
  assert.ok(match, `psql result did not contain backend PID: ${result.stdout}`);
  return match[1];
}

function resultLine(result) {
  return result.stdout
    .split(/\r?\n/)
    .find((line) => line.startsWith("RESULT="))
    ?.slice("RESULT=".length);
}

async function concurrentConnections(calls) {
  const results = await Promise.all(calls);
  const pids = results.map(backendPid);
  assert.equal(
    new Set(pids).size,
    results.length,
    "each concurrent operation must use a distinct PostgreSQL backend",
  );
  return results;
}

async function clearTestState() {
  await admin(`
    delete from public.blocks
    where blocker_id in ('${alpha}', '${beta}', '${gamma}')
       or blocked_id in ('${alpha}', '${beta}', '${gamma}');
    delete from public.message_send_events
    where sender_id in ('${alpha}', '${beta}', '${gamma}');
    delete from public.message_rate_state
    where user_id in ('${alpha}', '${beta}', '${gamma}');
    delete from public.conversations
    where (participant_low_id, participant_high_id) in (
      ('${alpha}'::uuid, '${beta}'::uuid),
      ('${alpha}'::uuid, '${gamma}'::uuid)
    );
  `);
}

async function restoreSeed() {
  await clearTestState();
  await admin(`
    insert into public.conversations (
      id, participant_low_id, participant_high_id, created_by,
      last_message_sequence, created_at
    ) values (
      '${seededConversation}',
      '${alpha}',
      '${beta}',
      '${alpha}',
      3,
      timezone('utc', now())
    );
    insert into public.messages (
      id, conversation_id, sender_id, sequence, body, created_at
    ) values
      (
        '30000000-0000-0000-0000-000000000001',
        '${seededConversation}', '${alpha}', 1,
        'Would you like to play badminton this weekend?',
        timezone('utc', now())
      ),
      (
        '30000000-0000-0000-0000-000000000002',
        '${seededConversation}', '${beta}', 2,
        'Yes, that sounds great.',
        timezone('utc', now())
      ),
      (
        '30000000-0000-0000-0000-000000000003',
        '${seededConversation}', '${alpha}', 3,
        'I usually play at a relaxed beginner level.',
        timezone('utc', now())
      );
  `);
}

async function createConversation(targetId, appName, pauseMs = 0) {
  const sql = authenticatedSql(
    alpha,
    `select 'RESULT=' || public.create_or_get_conversation('${targetId}'::uuid)`,
    { pauseMs },
  );
  return runDocker(sql, { appName });
}

async function sendMessage(userId, conversationId, label, appName, pauseMs = 0) {
  const sql = authenticatedSql(
    userId,
    `select 'RESULT=' || m.message_id::text || '|' || m.sequence::text
       from public.send_message('${conversationId}'::uuid, '${label}') m`,
    { pauseMs },
  );
  return runDocker(sql, { appName });
}

async function createConversationConcurrencyTest() {
  const calls = Array.from({ length: 12 }, (_, index) =>
    createConversation(beta, `pingpal_create_${index}`, 1000),
  );
  const results = await concurrentConnections(calls);
  for (const result of results) {
    assert.equal(result.code, 0, result.stderr || result.stdout);
  }
  const ids = results.map(resultLine);
  assert.ok(ids.every(Boolean), "each conversation RPC must return an ID");
  assert.equal(new Set(ids).size, 1, "all requests must return the same conversation");
  assert.equal(
    await admin(`
      select count(*) from public.conversations
      where participant_low_id = '${alpha}'
        and participant_high_id = '${beta}';
    `),
    "1",
    "concurrent creation must leave exactly one canonical pair",
  );
  logger.log("PASS concurrent conversation creation: 12 independent connections, one pair");
  return ids[0];
}

async function senderRateConcurrencyTest(conversationAB, conversationAC) {
  await admin(`
    delete from public.message_send_events where sender_id = '${alpha}';
    delete from public.message_rate_state where user_id = '${alpha}';
  `);

  const attempts = 30;
  const results = await concurrentConnections(
    Array.from({ length: attempts }, (_, index) => {
      const conversationId = index % 2 === 0 ? conversationAB : conversationAC;
      return sendMessage(
        alpha,
        conversationId,
        `Fictional concurrent rate test ${index + 1}`,
        `pingpal_rate_${index}`,
        1000,
      );
    }),
  );
  const accepted = results.filter((result) => result.code === 0);
  const limited = results.filter(
    (result) =>
      result.code !== 0 &&
      result.stderr.includes("Message rate limit exceeded"),
  );
  assert.equal(accepted.length, 20, "exactly 20 simultaneous sends should be accepted");
  assert.equal(limited.length, 10, "remaining simultaneous sends should be rate limited");
  assert.equal(
    await admin(`select count(*) from public.message_send_events where sender_id = '${alpha}';`),
    "20",
    "the sender-wide event count must not exceed the limit",
  );
  assert.equal(
    await admin(`
      select count(*) from public.messages
      where sender_id = '${alpha}'
        and conversation_id in ('${conversationAB}', '${conversationAC}');
    `),
    "20",
    "rejected requests must not create messages",
  );
  logger.log("PASS sender-wide rate limit: 30 simultaneous sends across two conversations yielded 20 accepted");
}

async function messageSequenceConcurrencyTest(conversationAB) {
  await admin(`
    delete from public.message_send_events
    where sender_id in ('${alpha}', '${beta}');
    delete from public.message_rate_state
    where user_id in ('${alpha}', '${beta}');
    delete from public.messages where conversation_id = '${conversationAB}';
    update public.conversations
    set last_message_sequence = 0
    where id = '${conversationAB}';
  `);

  const sendCount = 18;
  const results = await concurrentConnections(
    Array.from({ length: sendCount }, (_, index) => {
      const sender = index % 2 === 0 ? alpha : beta;
      return sendMessage(
        sender,
        conversationAB,
        `Fictional sequence test ${index + 1}`,
        `pingpal_sequence_${index}`,
        1000,
      );
    }),
  );
  for (const result of results) {
    assert.equal(result.code, 0, result.stderr || result.stdout);
  }

  const returnedSequences = results
    .map(resultLine)
    .map((value) => Number(value?.split("|")[1]))
    .sort((left, right) => left - right);
  assert.deepEqual(
    returnedSequences,
    Array.from({ length: sendCount }, (_, index) => index + 1),
    "concurrent sends must receive unique contiguous sequence numbers",
  );
  assert.equal(
    await admin(`
      select last_message_sequence::text
      from public.conversations
      where id = '${conversationAB}';
    `),
    String(sendCount),
    "conversation sequence must finish at the final message",
  );
  assert.equal(
    await admin(`
      select string_agg(sequence::text, ',' order by sequence)
      from public.messages
      where conversation_id = '${conversationAB}';
    `),
    Array.from({ length: sendCount }, (_, index) => index + 1).join(","),
    "persisted message ordering must be contiguous and monotonic",
  );
  logger.log("PASS message sequencing: 18 concurrent sends received sequences 1..18");
}

async function rateBoundaryAttempt(userId, conversationId, timestampExpression, expected) {
  await admin(`
    delete from public.message_send_events where sender_id = '${userId}';
    delete from public.message_rate_state where user_id = '${userId}';
  `);
  const result = await runDocker(`
    begin;
    insert into public.message_send_events(sender_id, sent_at)
    select '${userId}', ${timestampExpression}
    from generate_series(1, 20);
    set local role authenticated;
    select set_config('request.jwt.claim.sub', '${userId}', true);
    select * from public.send_message(
      '${conversationId}'::uuid,
      'Fictional rolling-window boundary check'
    );
    commit;
  `);

  if (expected === "accepted") {
    assert.equal(result.code, 0, result.stderr || result.stdout);
    assert.equal(
      await admin(`select count(*) from public.message_send_events where sender_id = '${userId}';`),
      "1",
      "expired events must be removed before the newly accepted event is stored",
    );
  } else {
    assert.notEqual(result.code, 0, "send inside the active window must be rejected");
    assert.match(result.stderr, /Message rate limit exceeded/);
  }
}

async function rollingBoundaryTest(conversationAB) {
  const exactCutoff =
    "timezone('utc', now()) - interval '60 seconds'";
  const justInside =
    "timezone('utc', now()) - interval '60 seconds' + interval '1 microsecond'";
  const justExpired =
    "timezone('utc', now()) - interval '60 seconds' - interval '1 microsecond'";
  const priorUtcMinuteEnd =
    "date_trunc('minute', timezone('utc', now())) - interval '1 microsecond'";

  await rateBoundaryAttempt(alpha, conversationAB, exactCutoff, "accepted");
  await rateBoundaryAttempt(alpha, conversationAB, justExpired, "accepted");
  await rateBoundaryAttempt(alpha, conversationAB, justInside, "limited");
  await rateBoundaryAttempt(alpha, conversationAB, priorUtcMinuteEnd, "limited");
  logger.log("PASS rolling-window boundaries: exact/expired cutoff accepted; inside-window and prior-minute events retained");
}

async function waitForActivity(appName, predicate, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  let latest = "";
  while (Date.now() < deadline) {
    latest = await admin(`
      select pid::text || '|' ||
             coalesce(wait_event_type, '') || '|' ||
             coalesce(wait_event, '') || '|' ||
             coalesce(state, '')
      from pg_stat_activity
      where application_name = '${appName}';
    `);
    if (predicate(latest)) return latest;
    await delay(40);
  }
  throw new Error(`Timed out waiting for ${appName}; last activity was "${latest}"`);
}

async function sendBlockConcurrencyTest(conversationAB) {
  await admin(`
    delete from public.message_send_events where sender_id = '${alpha}';
    delete from public.message_rate_state where user_id = '${alpha}';
    delete from public.blocks
    where (blocker_id = '${alpha}' and blocked_id = '${beta}')
       or (blocker_id = '${beta}' and blocked_id = '${alpha}');
  `);
  const messageCountBefore = await admin(
    `select count(*) from public.messages where conversation_id = '${conversationAB}';`,
  );

  const blocker = runDocker(
    `begin;
     set local role authenticated;
     select set_config('request.jwt.claim.sub', '${alpha}', true);
     select public.set_block('${beta}'::uuid);
     select pg_sleep(2);
     commit;`,
    { appName: "pingpal_block_holder" },
  );
  const blockerActivity = await waitForActivity(
    "pingpal_block_holder",
    (activity) => activity.split("|")[1] === "Timeout" && activity.split("|")[2] === "PgSleep",
  );

  const sender = runDocker(
    authenticatedSql(
      alpha,
      `select * from public.send_message(
        '${conversationAB}'::uuid,
        'Fictional send racing with block'
      )`,
    ),
    { appName: "pingpal_send_block_race" },
  );
  const senderActivity = await waitForActivity(
    "pingpal_send_block_race",
    (activity) => activity.split("|")[1] === "Lock" && activity.split("|")[2] === "advisory",
  );
  assert.notEqual(
    blockerActivity.split("|")[0],
    senderActivity.split("|")[0],
    "blocking and sending must occupy separate PostgreSQL backends",
  );

  const [blockResult, sendResult] = await Promise.all([blocker, sender]);
  assert.equal(blockResult.code, 0, blockResult.stderr || blockResult.stdout);
  assert.notEqual(sendResult.code, 0, "send ordered after the block must fail");
  assert.match(sendResult.stderr, /Messaging is blocked/);
  assert.equal(
    await admin(`
      select count(*) from public.messages
      where conversation_id = '${conversationAB}';
    `),
    messageCountBefore,
    "a send rejected after block commit must not insert a message",
  );
  assert.equal(
    await admin(`
      select count(*) from public.blocks
      where blocker_id = '${alpha}' and blocked_id = '${beta}';
    `),
    "1",
    "the block must commit before the waiting send proceeds",
  );
  logger.log("PASS concurrent send/block: independent sender waited on pair advisory lock and was rejected after block");
}

async function main() {
  const containerStatus = await new Promise((resolve, reject) => {
    const child = spawn(
      "docker",
      ["inspect", "--format", "{{.State.Running}}", container],
      { windowsHide: true },
    );
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => (stdout += chunk));
    child.stderr.setEncoding("utf8").on("data", (chunk) => (stderr += chunk));
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
  assert.equal(
    containerStatus.code,
    0,
    `Local Supabase database container "${container}" is unavailable. Start local Supabase first. ${containerStatus.stderr}`,
  );
  assert.equal(containerStatus.stdout.trim(), "true", "local database must be running");
  await admin("select 1;");

  await clearTestState();
  try {
    const conversationAB = await createConversationConcurrencyTest();
    const createAC = await createConversation(gamma, "pingpal_create_ac");
    assert.equal(createAC.code, 0, createAC.stderr || createAC.stdout);
    const conversationAC = resultLine(createAC);
    assert.ok(conversationAC, "second conversation ID must be returned");

    await senderRateConcurrencyTest(conversationAB, conversationAC);
    await messageSequenceConcurrencyTest(conversationAB);
    await rollingBoundaryTest(conversationAB);
    await sendBlockConcurrencyTest(conversationAB);
  } finally {
    await restoreSeed();
  }
}

main().catch((error) => {
  logger.error(error);
  process.exitCode = 1;
});
