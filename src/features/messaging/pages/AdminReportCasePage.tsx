import { useState } from "react";
import { Link, useParams } from "react-router";
import { resolveReportCase } from "../api/safety";

export default function AdminReportCasePage() {
  const { reportId } = useParams();
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  async function resolve() {
    if (!reportId) return;
    try {
      await resolveReportCase(reportId, note);
      setMessage("Resolution recorded.");
    } catch {
      setMessage("The resolution could not be recorded.");
    }
  }

  return (
    <section>
      <Link className="text-focus-link" to="/admin/reports">
        ← Report queue
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Restricted report case</h1>
      <p className="mt-3 text-muted-ink">Case: {reportId}</p>
      <label className="mt-5 block font-semibold" htmlFor="resolution-note">
        Resolution note
      </label>
      <textarea
        className="mt-2 min-h-32 w-full rounded-lg border border-control-border px-3 py-2"
        id="resolution-note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <button
        className="button-primary mt-4"
        onClick={() => void resolve()}
        type="button"
      >
        Record resolution
      </button>
      {message && <p className="mt-3" role="status">{message}</p>}
    </section>
  );
}
