import { getSupabaseClient } from "../../../lib/supabase/client";
import type { ConversationMessage, InboxConversation } from "../types";

export async function createOrGetConversation(targetUserId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("create_or_get_conversation", {
    p_target_user_id: targetUserId,
  });
  if (error) throw error;
  return data as string;
}

export async function getInbox(limit = 20, offset = 0) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("get_inbox", {
    p_limit: limit,
    p_offset: offset,
  });
  if (error) throw error;
  return (data ?? []) as InboxConversation[];
}

export async function getConversationHistory(
  conversationId: string,
  beforeSequence: number | null = null,
  limit = 50,
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("get_conversation_history", {
    p_conversation_id: conversationId,
    p_before_sequence: beforeSequence,
    p_limit: limit,
  });
  if (error) throw error;
  return (data ?? []) as ConversationMessage[];
}

export async function sendMessage(conversationId: string, body: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("send_message", {
    p_conversation_id: conversationId,
    p_body: body,
  });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  return row as {
    message_id: string;
    sequence: number;
    sent_at: string;
  };
}

export async function markConversationRead(
  conversationId: string,
  sequence: number,
) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("mark_conversation_read", {
    p_conversation_id: conversationId,
    p_requested_sequence: sequence,
  });
  if (error) throw error;
  return data as number;
}

export async function setBlock(userId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.rpc("set_block", {
    p_blocked_user_id: userId,
  });
  if (error) throw error;
}

export async function removeOwnBlock(userId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { error } = await supabase.rpc("remove_own_block", {
    p_blocked_user_id: userId,
  });
  if (error) throw error;
}

export async function isMessagingBlocked(userId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.rpc("is_messaging_blocked", {
    p_other_user_id: userId,
  });
  if (error) throw error;
  return Boolean(data);
}
