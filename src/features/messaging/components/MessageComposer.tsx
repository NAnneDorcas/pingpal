import { useState } from "react";
import {
  countUnicodeCodePoints,
  validateMessage,
} from "../validation/messageValidation";

interface Props {
  disabled?: boolean;
  blocked?: boolean;
  onSend: (body: string) => Promise<void>;
}

export default function MessageComposer({
  disabled = false,
  blocked = false,
  onSend,
}: Props) {
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  return (
    <form
      className="mt-5"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        const validationError = validateMessage(body);
        if (validationError) {
          setError(validationError);
          return;
        }
        setSending(true);
        try {
          await onSend(body);
          setBody("");
        } catch (reason) {
          setError(
            reason instanceof Error
              ? reason.message
              : "The message could not be sent.",
          );
        } finally {
          setSending(false);
        }
      }}
    >
      {blocked && (
        <p className="mb-3 rounded-lg border border-warning/30 bg-warning/5 p-3 text-sm">
          Messaging is disabled while a block is active. Existing history remains available.
        </p>
      )}
      {error && (
        <p className="mb-3 rounded-lg border border-error/30 p-3 text-sm text-error" role="alert">
          {error}
        </p>
      )}
      <label className="font-semibold" htmlFor="message-body">
        Message
      </label>
      <textarea
        aria-describedby="message-count"
        className="mt-2 min-h-24 w-full rounded-lg border border-control-border px-3 py-2"
        disabled={disabled || blocked || sending}
        id="message-body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-ink" id="message-count">
          {countUnicodeCodePoints(body)} / 2,000
        </p>
        <button
          className="button-primary"
          disabled={disabled || blocked || sending}
          type="submit"
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
}
