import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { getSupabaseClient } from "../../lib/supabase/client";
import { validateEmail, validatePassword } from "./authValidation";

export default function RegisterPage() {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [declaredAdult, setDeclaredAdult] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError) nextErrors.email = emailError;
    if (passwordError) nextErrors.password = passwordError;
    if (!declaredAdult) nextErrors.adult = "Confirm that you are 18 or older.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!supabase) {
      setStatus("error");
      setMessage("Supabase is not configured. Add the two public environment values and restart the app.");
      return;
    }

    setStatus("submitting");
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          declared_18_plus: true,
          policy_version: "m2-v1",
        },
        emailRedirectTo: `${window.location.origin}/verify-email`,
      },
    });

    if (error) {
      setStatus("error");
      setMessage("Registration could not be completed. Check your details and try again.");
      return;
    }

    setStatus("success");
    setMessage("Check your email and follow the verification link to continue.");
  }

  return (
    <section className="mx-auto max-w-xl">
      <h1 className="text-3xl font-bold">Create your PingPal account</h1>
      {status === "success" ? (
        <div className="mt-6 rounded-xl border border-success/30 bg-white p-6" role="status">
          <p className="font-semibold text-success">{message}</p>
          <Link className="button-secondary mt-5 inline-flex" to="/verify-email">
            Continue to verification
          </Link>
        </div>
      ) : (
        <form className="mt-6 space-y-5 rounded-xl border border-divider bg-surface p-6" onSubmit={handleSubmit} noValidate>
          {status === "error" && (
            <p className="rounded-lg border border-error/30 bg-error/5 p-3 text-error" role="alert">
              {message}
            </p>
          )}
          <div>
            <label className="block font-semibold" htmlFor="register-email">Email</label>
            <input
              aria-describedby={errors.email ? "register-email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
              className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3"
              id="register-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            {errors.email && <p className="mt-2 text-sm text-error" id="register-email-error">{errors.email}</p>}
          </div>
          <div>
            <label className="block font-semibold" htmlFor="register-password">Password</label>
            <p className="mt-1 text-sm text-muted-ink">Use at least 12 characters.</p>
            <input
              aria-describedby={errors.password ? "register-password-error" : "register-password-help"}
              aria-invalid={Boolean(errors.password)}
              className="mt-2 min-h-11 w-full rounded-lg border border-control-border px-3"
              id="register-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {errors.password && <p className="mt-2 text-sm text-error" id="register-password-error">{errors.password}</p>}
            <span className="sr-only" id="register-password-help">At least 12 characters.</span>
          </div>
          <div>
            <label className="flex items-start gap-3">
              <input
                checked={declaredAdult}
                className="mt-1 h-5 w-5"
                onChange={(event) => setDeclaredAdult(event.target.checked)}
                type="checkbox"
              />
              <span>I confirm that I am 18 or older.</span>
            </label>
            {errors.adult && <p className="mt-2 text-sm text-error">{errors.adult}</p>}
          </div>
          <button className="button-primary w-full" disabled={status === "submitting"} type="submit">
            {status === "submitting" ? "Creating account..." : "Create account"}
          </button>
          <p className="text-sm text-muted-ink">
            Already have an account? <Link className="font-semibold text-focus-link" to="/login">Log in</Link>
          </p>
        </form>
      )}
    </section>
  );
}
