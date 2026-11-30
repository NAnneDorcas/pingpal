import { describe, expect, it } from "vitest";
import { readSupabaseEnvironment } from "./env";

describe("readSupabaseEnvironment", () => {
  it("allows the application to run without Supabase configuration", () => {
    expect(readSupabaseEnvironment({})).toBeNull();
    expect(
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "",
        VITE_SUPABASE_PUBLISHABLE_KEY: "",
      }),
    ).toBeNull();
  });

  it("rejects partial, malformed, insecure, and non-publishable configuration", () => {
    expect(() =>
      readSupabaseEnvironment({ VITE_SUPABASE_URL: "https://example.supabase.co" }),
    ).toThrow(/requires both/);

    expect(() =>
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "not-a-url",
        VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_key",
      }),
    ).toThrow(/valid absolute URL/);

    expect(() =>
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "http://example.supabase.co",
        VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_key",
      }),
    ).toThrow(/must use HTTPS/);

    expect(() =>
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "https://example.supabase.co",
        VITE_SUPABASE_PUBLISHABLE_KEY: "sb_secret_test_key",
      }),
    ).toThrow(/publishable key/);
  });

  it("accepts HTTPS services and local HTTP development URLs", () => {
    expect(
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "https://example.supabase.co/",
        VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_key",
      }),
    ).toEqual({
      url: "https://example.supabase.co",
      publishableKey: "sb_publishable_test_key",
    });

    expect(
      readSupabaseEnvironment({
        VITE_SUPABASE_URL: "http://127.0.0.1:54321",
        VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_local_test_key",
      }),
    ).toEqual({
      url: "http://127.0.0.1:54321",
      publishableKey: "sb_publishable_local_test_key",
    });
  });
});
