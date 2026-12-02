import { useState } from "react";

interface Props {
  subjectLabel: string;
  onSubmit: (details: string) => Promise<void>;
}

export default function ReportDialog({ subjectLabel, onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setSubmitting(true);
    setMessage("");
    try {
      await onSubmit(details);
      setMessage(
        "Your report was submitted. Thank you for helping keep PingPal safe.",
      );
      setOpen(false);
    } catch (reason) {
      setMessage(
        reason instanceof Error
          ? "The report could not be submitted. Please try again."
          : "The report could not be submitted.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <button
        className="rounded text-focus-link underline-offset-4 hover:underline"
        onClick={() => setOpen(true)}
        type="button"
      >
        Report
      </button>
      {open && (
        <div className="mt-4 rounded-xl border border-divider bg-canvas p-4">
          <h2 className="font-bold">Report {subjectLabel}</h2>
          <label className="mt-3 block text-sm font-semibold" htmlFor="report-details">
            Optional details
          </label>
          <textarea
            className="mt-2 min-h-24 w-full rounded-lg border border-control-border px-3 py-2"
            id="report-details"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
          />
          <div className="mt-3 flex gap-3">
            <button
              className="button-primary"
              disabled={submitting}
              onClick={() => void submit()}
              type="button"
            >
              Submit report
            </button>
            <button
              className="button-secondary"
              onClick={() => setOpen(false)}
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {message && (
        <p className="mt-3 text-sm text-success" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
