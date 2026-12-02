export interface InboxConversation {
  conversation_id: string;
  participant_id: string;
  participant_name: string;
  last_message_sequence: number;
  last_message_preview: string | null;
  last_message_at: string | null;
  unread_count: number;
}

export interface ConversationMessage {
  message_id: string;
  sender_id: string;
  sequence: number;
  body: string;
  created_at: string;
}
