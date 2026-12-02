import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { getSupabaseClient } from "../../lib/supabase/client";
import { validateEmail, validatePassword } from "./authValidation";

export default function LoginPage() {
  const supabase = getSupabaseClient();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (validateEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (validatePassword(password)) {
      setError("Your password must contain at least 12 characters.");
      return;
    }
    if (!supabase) {
      setError("Supabase is not configured. Add the two public environment values and restart the app.");
      return;
    }

    setSubmitting(true);
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmitting(false);

    if (signInError) {
      setError("Email or password was not accepted.");
      return;
    }
    if (!data.user.email_confirmed_at) {
      navigate("/verify-email");
      return;
    }
    navigate("/profile");
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="text-3xl font-bold">Log in to PingPal</h1>
      <form className="mt-6 space-y-5 rounded-xl border border-divider bg-surface p-6" onSubmit={handleSubmit} noValidate>
        {error && <p className="rounded-lg border border-error/30 bg-error/5 p-3 text-error" role="alert">{error}</p>}
        <div>
          <label className="block font-semibold" htmlFor="login-email">Email</label>
          <input className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3" id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="login-password">Password</label>
          <input className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3" id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>
        <button className="button-primary w-full" disabled={submitting} type="submit">{submitting ? "Logging in..." : "Log in"}</button>
        <p className="text-sm text-muted-ink">
          New to PingPal? <Link className="font-semibold text-focus-link" to="/register">Create an account</Link>
        </p>
      </form>
    </section>
  );
}
