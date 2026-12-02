import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import Avatar from "../../../components/Avatar";
import { getSupabaseClient } from "../../../lib/supabase/client";
import { useAuth } from "../../auth/authContext";
import {
  getConversationHistory,
  getInbox,
  isMessagingBlocked,
  markConversationRead,
  removeOwnBlock,
  sendMessage,
  setBlock,
} from "../api/messaging";
import { submitMessageReport } from "../api/safety";
import MessageComposer from "../components/MessageComposer";
import ReportDialog from "../components/ReportDialog";
import type { ConversationMessage } from "../types";

export default function ConversationPage() {
  const { conversationId } = useParams();
  const { user } = useAuth();
  const supabase = getSupabaseClient();
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [participantName, setParticipantName] = useState("Player");
  const [participantId, setParticipantId] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(conversationId));
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState(
    conversationId ? "" : "Conversation unavailable.",
  );

  const oldestSequence = useMemo(() => {
    if (messages.length === 0) return null;
    return Math.min(...messages.map((message) => message.sequence));
  }, [messages]);

  useEffect(() => {
    if (!conversationId) {
      return;
    }

    let active = true;
    void Promise.all([
      getConversationHistory(conversationId, null, 50),
      getInbox(100, 0),
    ])
      .then(async ([history, inbox]) => {
        if (!active) return;
        const ascending = [...history].reverse();
        setMessages(ascending);
        const inboxItem = inbox.find(
          (item) => item.conversation_id === conversationId,
        );
        if (inboxItem) {
          setParticipantName(inboxItem.participant_name);
          setParticipantId(inboxItem.participant_id);
        }

        if (inboxItem) {
          setBlocked(await isMessagingBlocked(inboxItem.participant_id));
        }

        const highest = ascending.at(-1)?.sequence;
        if (highest) {
          await markConversationRead(conversationId, highest);
        }
      })
      .catch((reason) => {
        if (!active) return;
        setError(
          reason instanceof Error
            ? "The conversation could not be loaded."
            : "The conversation could not be loaded.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [conversationId]);

  useEffect(() => {
    if (!conversationId || !supabase) return;
    const channel = supabase
      .channel(`conversation:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const incoming = payload.new as ConversationMessage & {
            id: string;
          };
          setMessages((current) => {
            if (current.some((message) => message.message_id === incoming.id)) {
              return current;
            }
            const next = [
              ...current,
              {
                message_id: incoming.id,
                sender_id: incoming.sender_id,
                sequence: incoming.sequence,
                body: incoming.body,
                created_at: incoming.created_at,
              },
            ].sort((a, b) => a.sequence - b.sequence);
            const highest = next.at(-1)?.sequence;
            if (highest) {
              void markConversationRead(conversationId, highest);
            }
            return next;
          });
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [conversationId, supabase]);

  async function loadOlder() {
    if (!conversationId || oldestSequence === null) return;
    setLoadingOlder(true);
    try {
      const older = await getConversationHistory(
        conversationId,
        oldestSequence,
        50,
      );
      setMessages((current) =>
        [...older.reverse(), ...current].filter(
          (message, index, all) =>
            all.findIndex((item) => item.message_id === message.message_id) ===
            index,
        ),
      );
    } catch (reason) {
      setError(
        reason instanceof Error
          ? "Older messages could not be loaded."
          : "Older messages could not be loaded.",
      );
    } finally {
      setLoadingOlder(false);
    }
  }

  async function handleSend(body: string) {
    if (!conversationId) throw new Error("Conversation unavailable.");
    const sent = await sendMessage(conversationId, body);
    setMessages((current) => [
      ...current,
      {
        message_id: sent.message_id,
        sender_id: user?.id ?? "",
        sequence: sent.sequence,
        body,
        created_at: sent.sent_at,
      },
    ]);
  }

  async function handleBlock() {
    if (!participantId) return;
    if (blocked) {
      await removeOwnBlock(participantId);
      setBlocked(false);
    } else {
      await setBlock(participantId);
      setBlocked(true);
    }
  }

  if (loading) return <p role="status">Loading conversation...</p>;

  if (error && messages.length === 0) {
    return (
      <section role="alert">
        <h1 className="text-3xl font-bold">Conversation unavailable</h1>
        <p className="mt-3 text-muted-ink">{error}</p>
        <Link className="button-secondary mt-5 inline-flex" to="/inbox">
          Back to inbox
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link className="text-focus-link" to="/inbox">
            ← Inbox
          </Link>
          <Avatar displayName={participantName} size="small" />
          <h1 className="text-2xl font-bold">{participantName}</h1>
        </div>
        {participantId && (
          <button
            className="button-secondary"
            onClick={() => void handleBlock()}
            type="button"
          >
            {blocked ? "Unblock" : "Block"}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-error/30 p-3 text-error" role="alert">
          {error}
        </p>
      )}

      <div className="mt-5 space-y-3 rounded-xl border border-divider bg-surface p-4">
        {messages.length > 0 && (
          <button
            className="button-secondary w-full"
            disabled={loadingOlder}
            onClick={() => void loadOlder()}
            type="button"
          >
            {loadingOlder ? "Loading older messages..." : "Load older messages"}
          </button>
        )}
        {messages.length === 0 && (
          <p className="py-8 text-center text-muted-ink">
            No messages yet.
          </p>
        )}
        {messages.map((message) => {
          const mine = message.sender_id === user?.id;
          return (
            <article
              className={`max-w-[85%] rounded-xl border p-3 ${
                mine
                  ? "ml-auto border-primary/30 bg-primary/10"
                  : "mr-auto border-divider bg-canvas"
              }`}
              key={message.message_id}
            >
              <p className="leading-7">{message.body}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-xs text-muted-ink">
                  Sequence {message.sequence}
                </p>
                {!mine && (
                  <ReportDialog
                    subjectLabel="this message"
                    onSubmit={async (details) => {
                      await submitMessageReport(message.message_id, details);
                    }}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>

      <MessageComposer
        blocked={blocked}
        onSend={handleSend}
      />
    </section>
  );
}
