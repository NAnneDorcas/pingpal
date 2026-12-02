import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  listReportCases,
  resolveReportCase,
} from "../api/safety";

interface ReportCase {
  case_id: string;
  reporter_id: string;
  subject_profile_id: string | null;
  subject_message_id: string | null;
  details: string | null;
  status: string;
  created_at: string;
}

export default function AdminReportsPage() {
  const [cases, setCases] = useState<ReportCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void listReportCases()
      .then((data) => {
        if (active) setCases(data as ReportCase[]);
      })
      .catch((reason) => {
        if (active) {
          setError(
            reason instanceof Error
              ? "Report review is restricted or unavailable."
              : "Report review is restricted.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function resolve(caseId: string) {
    await resolveReportCase(caseId, "");
    setCases((current) =>
      current.map((item) =>
        item.case_id === caseId ? { ...item, status: "resolved" } : item,
      ),
    );
  }

  if (loading) return <p role="status">Loading restricted report review...</p>;
  if (error) {
    return (
      <section role="alert">
        <h1 className="text-3xl font-bold">Restricted report review</h1>
        <p className="mt-3 text-error">{error}</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Restricted report review</h1>
      {cases.length === 0 ? (
        <p className="mt-5 text-muted-ink">No report cases are available.</p>
      ) : (
        <div className="mt-5 grid gap-4">
          {cases.map((item) => (
            <article className="rounded-xl border border-divider bg-surface p-5" key={item.case_id}>
              <p className="font-bold">Case {item.case_id}</p>
              <p className="mt-2 text-sm text-muted-ink">
                Status: {item.status}
              </p>
              <p className="mt-2 text-sm">
                Subject:{" "}
                {item.subject_profile_id
                  ? `profile ${item.subject_profile_id}`
                  : `message ${item.subject_message_id}`}
              </p>
              {item.details && (
                <p className="mt-2 text-sm text-muted-ink">
                  {item.details}
                </p>
              )}
              {item.status !== "resolved" && (
                <button
                  className="button-primary mt-4"
                  onClick={() => void resolve(item.case_id)}
                  type="button"
                >
                  Record resolution
                </button>
              )}
              <Link className="mt-4 block text-focus-link" to={`/admin/reports/${item.case_id}`}>
                Open case
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
