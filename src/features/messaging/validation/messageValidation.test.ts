import { describe, expect, it } from "vitest";
import {
  countUnicodeCodePoints,
  isUnicodeWhiteSpaceOnly,
  validateMessage,
} from "./messageValidation";

describe("M4 message validation", () => {
  it("accepts a normal message", () => {
    expect(validateMessage("Let's play badminton")).toBeNull();
  });

  it("rejects empty and whitespace-only messages", () => {
    expect(validateMessage("")).not.toBeNull();
    expect(isUnicodeWhiteSpaceOnly("\u2003\u2002")).toBe(true);
    expect(validateMessage("\u2003\u2002")).not.toBeNull();
  });

  it("counts Unicode code points including supplementary characters", () => {
    expect(countUnicodeCodePoints("😀".repeat(2000))).toBe(2000);
    expect(validateMessage("😀".repeat(2001))).not.toBeNull();
  });
});
