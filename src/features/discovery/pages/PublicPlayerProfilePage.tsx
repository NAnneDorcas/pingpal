import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Avatar from "../../../components/Avatar";
import { getPublicPlayerProfile } from "../api/discovery";
import type { PublicPlayerProfile } from "../types";

export default function PublicPlayerProfilePage() {
  const { userId } = useParams();
  const [profile, setProfile] = useState<PublicPlayerProfile | null>(null);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState(userId ? "" : "Profile unavailable.");

  useEffect(() => {
    if (!userId) {
      return;
    }

    let active = true;
    void getPublicPlayerProfile(userId)
      .then((result) => {
        if (active) setProfile(result);
      })
      .catch((reason) => {
        if (active) {
          setProfile(null);
          setError(reason instanceof Error ? reason.message : "Profile unavailable.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  if (loading) {
    return <p role="status">Loading player profile...</p>;
  }

  if (error) {
    return (
      <section role="alert">
        <h1 className="text-3xl font-bold">Profile unavailable</h1>
        <p className="mt-3 text-muted-ink">{error}</p>
        <Link className="button-secondary mt-5 inline-flex" to="/players">
          Back to discovery
        </Link>
      </section>
    );
  }

  if (!profile) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Player not found</h1>
        <p className="mt-3 text-muted-ink">
          This public profile is unavailable or does not exist.
        </p>
        <Link className="button-secondary mt-5 inline-flex" to="/players">
          Back to discovery
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl rounded-xl border border-divider bg-surface p-6 sm:p-8">
      <Link className="text-focus-link" to="/players">
        ← Back to discovery
      </Link>
      <div className="mt-5 flex items-start gap-5">
        <Avatar displayName={profile.display_name} size="large" />
        <div>
          <h1 className="text-3xl font-bold">{profile.display_name}</h1>
          <p className="mt-2 text-muted-ink">{profile.primary_city}</p>
        </div>
      </div>

      {profile.short_bio && (
        <section className="mt-6">
          <h2 className="text-xl font-bold">About</h2>
          <p className="mt-2 leading-7 text-muted-ink">{profile.short_bio}</p>
        </section>
      )}

      <section className="mt-6">
        <h2 className="text-xl font-bold">Sports and skill levels</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {profile.sports.map((item) => (
            <li className="rounded-lg border border-divider p-4" key={item.sport}>
              <p className="font-semibold">{item.sport}</p>
              <p className="mt-1 text-sm text-muted-ink">
                {item.skillLevel} · self-described
              </p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-sm text-muted-ink">
        Last profile update:{" "}
        {profile.updated_at
          ? new Date(profile.updated_at).toLocaleDateString()
          : "Not available"}
      </p>

      <section className="mt-6 rounded-lg border border-divider bg-canvas p-4">
        <h2 className="font-bold">Public contact information</h2>
        {profile.opted_in_contacts.length > 0 ? (
          <ul className="mt-2 space-y-1 text-muted-ink">
            {profile.opted_in_contacts.map((contact) => (
              <li key={contact.kind}>
                {contact.kind}: {contact.value}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted-ink">Contact hidden by default.</p>
        )}
      </section>
    </article>
  );
}
