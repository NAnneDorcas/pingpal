import { useEffect, useState, type FormEvent } from "react";
import { getSupabaseClient } from "../../lib/supabase/client";
import { useAuth } from "../auth/authContext";
import Avatar from "../../components/Avatar";
import {
  cities,
  countUnicodeCodePoints,
  normalizeNfc,
  skillLevels,
  sports,
  type SkillLevel,
  type Sport,
} from "./profileValidation";

interface SportSelection {
  sport: Sport;
  skillLevel: SkillLevel;
}

interface ContactDraft {
  kind: "Phone" | "Instagram" | "Telegram";
  value: string;
  isPublic: boolean;
}

const emptyContacts: ContactDraft[] = [
  { kind: "Phone", value: "", isPublic: false },
  { kind: "Instagram", value: "", isPublic: false },
  { kind: "Telegram", value: "", isPublic: false },
];

export default function ProfilePage() {
  const supabase = getSupabaseClient();
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);
  const [selections, setSelections] = useState<SportSelection[]>([]);
  const [biography, setBiography] = useState("");
  const [contacts, setContacts] = useState<ContactDraft[]>(emptyContacts);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error" | "deletion-error" | "deletion-success">("idle");
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState("");

  useEffect(() => {
    if (!supabase || !user) {
      queueMicrotask(() => setLoading(false));
      return;
    }

    let active = true;
    void Promise.all([
      supabase.from("player_profiles").select("display_name, primary_city, short_bio, updated_at").eq("user_id", user.id).maybeSingle(),
      supabase.from("player_sports").select("sport, skill_level").eq("user_id", user.id),
      supabase.from("profile_contacts").select("kind, value, is_public").eq("user_id", user.id),
    ]).then(([profileResult, sportsResult, contactsResult]) => {
      if (!active) return;
      if (profileResult.data) {
        setDisplayName(profileResult.data.display_name);
        setCity(profileResult.data.primary_city as (typeof cities)[number]);
        setBiography(profileResult.data.short_bio ?? "");
        setUpdatedAt(profileResult.data.updated_at);
      }
      if (!sportsResult.error) {
        setSelections(
          sportsResult.data.map((row) => ({
            sport: row.sport as Sport,
            skillLevel: row.skill_level as SkillLevel,
          })),
        );
      }
      if (!contactsResult.error) {
        setContacts(
          emptyContacts.map((empty) => {
            const existing = contactsResult.data.find((row) => row.kind === empty.kind);
            return existing
              ? { kind: empty.kind, value: existing.value, isPublic: existing.is_public }
              : empty;
          }),
        );
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [supabase, user]);

  function toggleSport(sport: Sport) {
    setSelections((current) => {
      const exists = current.find((selection) => selection.sport === sport);
      if (exists) return current.filter((selection) => selection.sport !== sport);
      return [...current, { sport, skillLevel: "Beginner" }];
    });
  }

  function changeSkill(sport: Sport, skillLevel: SkillLevel) {
    setSelections((current) =>
      current.map((selection) =>
        selection.sport === sport ? { ...selection, skillLevel } : selection,
      ),
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");
    setMessage("");

    const normalizedName = normalizeNfc(displayName).trim();
    const normalizedBio = normalizeNfc(biography);
    if (!normalizedName) {
      setFieldError("Display name is required.");
      return;
    }
    if (selections.length === 0) {
      setFieldError("Select at least one supported sport.");
      return;
    }
    if (countUnicodeCodePoints(normalizedBio) > 300) {
      setFieldError("Biography must be 300 characters or fewer.");
      return;
    }

    if (!supabase) {
      setStatus("error");
      setMessage("Supabase is not configured.");
      return;
    }

    setStatus("saving");
    const { error } = await supabase.rpc("save_player_profile", {
      p_display_name: normalizedName,
      p_primary_city: city,
      p_short_bio: normalizedBio || null,
      p_sports: selections.map((selection) => ({
        sport: selection.sport,
        skill_level: selection.skillLevel,
      })),
      p_contacts: contacts
        .filter((contact) => contact.value.trim())
        .map((contact) => ({
          kind: contact.kind,
          value: contact.value.trim(),
          is_public: contact.isPublic,
        })),
    });

    if (error) {
      setStatus("error");
      setMessage("Your profile could not be saved. Review the form and try again.");
      return;
    }

    setUpdatedAt(new Date().toISOString());
    setStatus("success");
    setMessage("Changes saved successfully.");
  }

  async function submitDeletionRequest() {
    if (!supabase) {
      setStatus("deletion-error");
      setMessage("Supabase is not configured.");
      return;
    }
    const { error } = await supabase.rpc("submit_account_deletion_request");
    if (error) {
      setStatus("deletion-error");
      setMessage("The deletion request could not be submitted.");
      return;
    }
    setStatus("deletion-success");
    setMessage("Your account and public-profile deletion request was submitted.");
  }

  if (loading) return <p role="status">Loading profile...</p>;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Create or edit your profile</h1>
        <p className="mt-2 text-muted-ink">Last profile update: {updatedAt ? new Date(updatedAt).toLocaleString() : "Not available"}</p>
      </header>

      {status === "success" && <p className="rounded-lg border border-success/30 p-3 text-success" role="status">{message}</p>}
      {status === "error" && <p className="rounded-lg border border-error/30 p-3 text-error" role="alert">{message}</p>}
      {fieldError && <p className="rounded-lg border border-error/30 p-3 text-error" role="alert">{fieldError}</p>}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="rounded-xl border border-divider bg-surface p-6">
          <div className="grid gap-5 sm:grid-cols-[4rem_minmax(0,1fr)]">
            <Avatar displayName={displayName} size="medium" />
            <div className="space-y-5">
              <div>
                <label className="block font-semibold" htmlFor="display-name">Display name</label>
                <input className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3" id="display-name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
              </div>
              <div>
                <label className="block font-semibold" htmlFor="primary-city">Primary city</label>
                <select className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3" id="primary-city" value={city} onChange={(event) => setCity(event.target.value as (typeof cities)[number])}>
                  {cities.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
            </div>
          </div>
        </section>

        <fieldset className="rounded-xl border border-divider bg-surface p-6">
          <legend className="px-2 text-lg font-bold">Supported sports</legend>
          <div className="space-y-3">
            {sports.map((sport) => {
              const selection = selections.find((item) => item.sport === sport);
              return (
                <div className="rounded-lg border border-divider p-4" key={sport}>
                  <label className="flex items-center gap-3 font-semibold">
                    <input checked={Boolean(selection)} className="h-5 w-5" onChange={() => toggleSport(sport)} type="checkbox" />
                    {sport}
                  </label>
                  {selection && (
                    <div className="mt-3">
                      <label className="block text-sm font-semibold" htmlFor={`skill-${sport}`}>Skill level</label>
                      <select className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3" id={`skill-${sport}`} value={selection.skillLevel} onChange={(event) => changeSkill(sport, event.target.value as SkillLevel)}>
                        {skillLevels.map((level) => <option key={level}>{level}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>

        <section className="rounded-xl border border-divider bg-surface p-6">
          <label className="block font-semibold" htmlFor="biography">Biography (optional)</label>
          <textarea
            aria-describedby="biography-count"
            className="mt-2 min-h-28 w-full rounded-lg border border-control-border px-3 py-2"
            id="biography"
            value={biography}
            onChange={(event) => setBiography(event.target.value)}
          />
          <p className="mt-2 text-sm text-muted-ink" id="biography-count">
            {countUnicodeCodePoints(normalizeNfc(biography))}/300 characters
          </p>
        </section>

        <section className="rounded-xl border border-divider bg-surface p-6">
          <h2 className="text-lg font-bold">Optional contact information</h2>
          <p className="mt-2 text-sm text-muted-ink">Each contact is private unless you turn on its public visibility.</p>
          <div className="mt-4 space-y-4">
            {contacts.map((contact, index) => (
              <div className="grid gap-3 sm:grid-cols-[10rem_minmax(0,1fr)_10rem]" key={contact.kind}>
                <label className="font-semibold" htmlFor={`contact-${contact.kind}`}>{contact.kind}</label>
                <input className="min-h-11 rounded-lg border border-control-border px-3" id={`contact-${contact.kind}`} value={contact.value} onChange={(event) => setContacts((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))} />
                <label className="flex items-center gap-2">
                  <input checked={contact.isPublic} onChange={(event) => setContacts((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, isPublic: event.target.checked } : item))} type="checkbox" />
                  Public
                </label>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <button className="button-primary" disabled={status === "saving"} type="submit">{status === "saving" ? "Saving..." : "Save changes"}</button>
          <button className="button-secondary" type="reset" onClick={() => window.location.reload()}>Cancel</button>
        </div>
      </form>

      <section className="rounded-xl border border-error/30 bg-surface p-6">
        <h2 className="text-lg font-bold">Account and public-profile deletion request</h2>
        <p className="mt-2 leading-7 text-muted-ink">This submits a request. It does not delete the account or profile, and processing/retention rules are not yet finalized.</p>
        {status === "deletion-success" && <p className="mt-4 text-success" role="status">{message}</p>}
        {status === "deletion-error" && <p className="mt-4 text-error" role="alert">{message}</p>}
        <button className="button-secondary mt-5" onClick={() => void submitDeletionRequest()} type="button">Request deletion</button>
      </section>
    </div>
  );
}
