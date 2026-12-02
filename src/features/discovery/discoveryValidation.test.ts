import { describe, expect, it } from "vitest";
import { normalizeDiscoverySearch } from "./api/discovery";

describe("discovery search state", () => {
  it("returns an empty key for whitespace-only search", () => {
    expect(normalizeDiscoverySearch(" \u2003\t ")).toBe("");
  });

  it("normalizes partial names with full case folding", () => {
    expect(normalizeDiscoverySearch("  STRA  ")).toBe("stra");
  });

  it("does not collapse internal whitespace", () => {
    expect(normalizeDiscoverySearch("Mira   Kask")).toBe("mira   kask");
  });
});
