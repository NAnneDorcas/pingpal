export function countUnicodeCodePoints(value: string): number {
  return Array.from(value).length;
}

export function validatePassword(password: string): string | null {
  if (countUnicodeCodePoints(password) < 12) {
    return "Password must contain at least 12 characters.";
  }
  return null;
}

export function validateEmail(email: string): string | null {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Enter a valid email address.";
  }
  return null;
}
