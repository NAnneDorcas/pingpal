export interface SupabaseEnvironment {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}

export interface SupabasePublicConfig {
  url: string;
  publishableKey: string;
}

export function readSupabaseEnvironment(
  environment: SupabaseEnvironment,
): SupabasePublicConfig | null {
  const urlValue = environment.VITE_SUPABASE_URL?.trim() ?? "";
  const keyValue = environment.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  if (!urlValue && !keyValue) {
    return null;
  }

  if (!urlValue || !keyValue) {
    throw new Error(
      "Supabase configuration requires both VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(urlValue);
  } catch {
    throw new Error("VITE_SUPABASE_URL must be a valid absolute URL.");
  }

  const isLocalHttp =
    parsedUrl.protocol === "http:" &&
    (parsedUrl.hostname === "localhost" ||
      parsedUrl.hostname === "127.0.0.1" ||
      parsedUrl.hostname === "[::1]");

  if (parsedUrl.protocol !== "https:" && !isLocalHttp) {
    throw new Error("VITE_SUPABASE_URL must use HTTPS except for local development.");
  }

  if (
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.hash ||
    parsedUrl.pathname !== "/"
  ) {
    throw new Error(
      "VITE_SUPABASE_URL must be an origin URL without credentials, path, or fragment.",
    );
  }

  if (!keyValue.startsWith("sb_publishable_")) {
    throw new Error(
      "VITE_SUPABASE_PUBLISHABLE_KEY must be a Supabase publishable key, never a secret or service-role key.",
    );
  }

  return {
    url: parsedUrl.origin,
    publishableKey: keyValue,
  };
}
