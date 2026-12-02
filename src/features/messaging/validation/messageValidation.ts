export function countUnicodeCodePoints(value: string): number {
  return Array.from(value).length;
}

export function isUnicodeWhiteSpaceOnly(value: string): boolean {
  return /^\p{White_Space}+$/u.test(value);
}

export function validateMessage(value: string): string | null {
  if (countUnicodeCodePoints(value) === 0) {
    return "Enter a message.";
  }
  if (isUnicodeWhiteSpaceOnly(value)) {
    return "A message cannot contain only whitespace.";
  }
  if (countUnicodeCodePoints(value) > 2000) {
    return "A message cannot exceed 2,000 characters.";
  }
  return null;
}
