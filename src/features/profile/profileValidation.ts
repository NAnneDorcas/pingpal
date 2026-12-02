export const cities = ["Tallinn", "Riga", "Vilnius", "Helsinki"] as const;
export const sports = [
  "Table Tennis",
  "Tennis",
  "Badminton",
  "Padel",
  "Pickleball",
] as const;
export const skillLevels = ["Beginner", "Intermediate", "Advanced"] as const;
export type Sport = (typeof sports)[number];
export type SkillLevel = (typeof skillLevels)[number];

export function countUnicodeCodePoints(value: string): number {
  return Array.from(value).length;
}

export function normalizeNfc(value: string): string {
  return value.normalize("NFC");
}

export function getInitials(displayName: string): string {
  if (typeof displayName !== "string") return "";
  const normalized = normalizeNfc(displayName).trim();
  if (!normalized) return "";

  const tokens = normalized.split(/\s+/u).filter(Boolean);
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
      : null;

  function firstGrapheme(value: string): string {
    if (segmenter) {
      const first = segmenter.segment(value)[Symbol.iterator]().next();
      return first.done ? "" : first.value.segment;
    }
    return Array.from(value)[0] ?? "";
  }

  if (tokens.length === 1) {
    return firstGrapheme(tokens[0]).toLocaleUpperCase();
  }

  return (
    firstGrapheme(tokens[0]) + firstGrapheme(tokens[tokens.length - 1])
  ).toLocaleUpperCase();
}
