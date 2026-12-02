import { describe, expect, it } from "vitest";
import {
  caseFoldUnicode15,
  trimUnicodeWhiteSpace,
} from "./caseFold";

describe("Unicode 15.1 discovery search", () => {
  it("trims leading and trailing Unicode whitespace", () => {
    expect(trimUnicodeWhiteSpace("\u2003 Mira Kask \u2002")).toBe("Mira Kask");
  });

  it("preserves internal whitespace", () => {
    expect(trimUnicodeWhiteSpace("Mira   Kask")).toBe("Mira   Kask");
  });

  it("uses full case folding for sharp s and long mappings", () => {
    expect(caseFoldUnicode15("Straße")).toBe("strasse");
    expect(caseFoldUnicode15("MASSE")).toBe("masse");
  });

  it("matches NFC-equivalent accented names", () => {
    expect(caseFoldUnicode15("Élodie")).toBe(caseFoldUnicode15("E\u0301lodie"));
  });

  it("does not strip diacritics", () => {
    expect(caseFoldUnicode15("Élodie")).not.toBe(caseFoldUnicode15("Elodie"));
  });

  it("supports Cyrillic and Greek case differences", () => {
    expect(caseFoldUnicode15("АННА")).toBe("анна");
    expect(caseFoldUnicode15("ΜΑΡΙΑ")).toBe("μαρια");
  });
});
