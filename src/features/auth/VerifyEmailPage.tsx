import { useAuth } from "./authContext";
import { getSupabaseClient } from "../../lib/supabase/client";
import { useState } from "react";
import { Link } from "react-router";

export default function VerifyEmailPage() {
  const { user, signOut } = useAuth();
  const supabase = getSupabaseClient();
  const [message, setMessage] = useState("");

  async function resend() {
    if (!supabase || !user?.email) {
      setMessage("Sign in with a configured Supabase project to resend verification.");
      return;
    }
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: user.email,
    });
    setMessage(error ? "The verification email could not be resent." : "Verification email resent.");
  }

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-divider bg-surface p-6">
      <h1 className="text-3xl font-bold">Verify your email</h1>
      <p className="mt-4 leading-7 text-muted-ink">
        Follow the verification link in your email. The account is not ready for profile setup until verification succeeds.
      </p>
      {message && <p className="mt-4" role="status">{message}</p>}
      <div className="mt-6 flex flex-wrap gap-3">
        {user && <button className="button-secondary" onClick={resend} type="button">Resend verification email</button>}
        {user && <button className="button-secondary" onClick={() => void signOut()} type="button">Log out</button>}
        <Link className="button-primary" to="/login">Back to login</Link>
      </div>
    </section>
  );
}
