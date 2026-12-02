import { describe, expect, it } from "vitest";
import { getInitials, normalizeNfc } from "./profileValidation";

describe("profile Unicode rules", () => {
  it("limits biography validation through NFC code points", () => {
    const value = "é".repeat(300);
    expect(Array.from(normalizeNfc(value)).length).toBe(300);
  });

  it("counts decomposed characters as composed code points after NFC", () => {
    expect(Array.from(normalizeNfc("e\u0301")).length).toBe(1);
  });

  it("derives uppercase initials from first and last whitespace-separated tokens", () => {
    expect(getInitials("anne dorcas njamen")).toBe("AN");
    expect(getInitials("kishor")).toBe("K");
  });

  it("uses grapheme-safe initials for Unicode text", () => {
    expect(getInitials("Élodie García")).toBe("ÉG");
  });

  it("handles lowercase names consistently", () => {
    expect(getInitials("  kishor   sapkota  ")).toBe("KS");
  });

  it("trims whitespace and ignores repeated whitespace", () => {
    expect(getInitials("\t Anne   Dorcas \n Njamen  ")).toBe("AN");
  });

  it("preserves and uppercases accented characters", () => {
    expect(getInitials("élise Dúval")).toBe("ÉD");
  });

  it("preserves non-Latin scripts", () => {
    expect(getInitials("李 雷")).toBe("李雷");
    expect(getInitials("Мария Иванова")).toBe("МИ");
  });

  it("extracts grapheme-safe combining characters", () => {
    expect(getInitials("e\u0301lodie García")).toBe("ÉG");
  });

  it("uses an empty fallback for missing or whitespace-only input", () => {
    expect(getInitials("")).toBe("");
    expect(getInitials("   \t  ")).toBe("");
  });
});
