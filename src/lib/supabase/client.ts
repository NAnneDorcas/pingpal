import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readSupabaseEnvironment } from "./env";

let supabaseClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const config = readSupabaseEnvironment({
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_PUBLISHABLE_KEY:
      import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  });

  if (!config) {
    return null;
  }

  supabaseClient ??= createClient(config.url, config.publishableKey);
  return supabaseClient;
}
