import { useEffect, useState } from "react";
import { Link } from "react-router";
import Avatar from "../../../components/Avatar";
import { getInbox } from "../api/messaging";
import type { InboxConversation } from "../types";

export default function InboxPage() {
  const [conversations, setConversations] = useState<InboxConversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  async function load(offset = 0) {
    if (offset === 0) setLoading(true);
    else setLoadingMore(true);
    setError("");
    try {
      const result = await getInbox(20, offset);
      setConversations((current) =>
        offset === 0 ? result : [...current, ...result],
      );
    } catch (reason) {
      setError(
        reason instanceof Error
          ? "The inbox could not be loaded."
          : "The inbox could not be loaded.",
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void load(0);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  if (loading) return <p role="status">Loading inbox...</p>;

  return (
    <section>
      <h1 className="text-3xl font-bold">Your conversations</h1>
      {error && (
        <div className="mt-5 rounded-xl border border-error/30 p-5" role="alert">
          <p className="text-error">{error}</p>
          <button
            className="button-secondary mt-3"
            onClick={() => void load(0)}
            type="button"
          >
            Retry
          </button>
        </div>
      )}
      {!error && conversations.length === 0 && (
        <div className="mt-5 rounded-xl border border-divider bg-surface p-8 text-center">
          <h2 className="text-xl font-bold">No conversations yet</h2>
          <p className="mt-2 text-muted-ink">
            Find a player to start a private conversation.
          </p>
          <Link className="button-primary mt-5 inline-flex" to="/players">
            Discover players
          </Link>
        </div>
      )}
      {!error && conversations.length > 0 && (
        <div className="mt-5 grid gap-3">
          {conversations.map((conversation) => (
            <Link
              className="flex items-center gap-4 rounded-xl border border-divider bg-surface p-4"
              key={conversation.conversation_id}
              to={`/inbox/${conversation.conversation_id}`}
            >
              <Avatar displayName={conversation.participant_name} size="medium" />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{conversation.participant_name}</p>
                <p className="mt-1 truncate text-sm text-muted-ink">
                  {conversation.last_message_preview ?? "No messages yet"}
                </p>
              </div>
              {conversation.unread_count > 0 && (
                <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-white">
                  {conversation.unread_count} unread
                </span>
              )}
            </Link>
          ))}
          {conversations.length % 20 === 0 && (
            <button
              className="button-secondary"
              disabled={loadingMore}
              onClick={() => void load(conversations.length)}
              type="button"
            >
              {loadingMore ? "Loading..." : "Load more"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
