import { describe, expect, it } from "vitest";
import { countUnicodeCodePoints, validatePassword } from "./authValidation";

describe("authentication validation", () => {
  it("requires at least 12 Unicode code points", () => {
    expect(validatePassword("12345678901")).toBeTruthy();
    expect(validatePassword("123456789012")).toBeNull();
  });

  it("counts surrogate-pair characters without trimming", () => {
    expect(countUnicodeCodePoints("😀😀😀")).toBe(3);
  });
});
