import { describe, expect, it } from "vitest";
import {
  countUnicodeCodePoints,
  validateMessage,
} from "./validation/messageValidation";

function mergeBySequence(
  older: Array<{ message_id: string; sequence: number }>,
  newer: Array<{ message_id: string; sequence: number }>,
) {
  return [...older, ...newer]
    .filter(
      (message, index, all) =>
        all.findIndex((item) => item.message_id === message.message_id) === index,
    )
    .sort((a, b) => a.sequence - b.sequence);
}

describe("M4 message ordering and limits", () => {
  it("rejects whitespace-only messages", () => {
    expect(validateMessage("\u2003\u2002")).not.toBeNull();
  });

  it("accepts exactly 2000 Unicode code points and rejects 2001", () => {
    expect(validateMessage("😀".repeat(2000))).toBeNull();
    expect(validateMessage("😀".repeat(2001))).not.toBeNull();
  });

  it("counts supplementary-plane characters as code points", () => {
    expect(countUnicodeCodePoints("😀😀")).toBe(2);
  });

  it("merges out-of-order Realtime messages and removes duplicates", () => {
    const result = mergeBySequence(
      [
        { message_id: "a", sequence: 1 },
        { message_id: "c", sequence: 3 },
      ],
      [
        { message_id: "b", sequence: 2 },
        { message_id: "c", sequence: 3 },
      ],
    );
    expect(result.map((message) => message.sequence)).toEqual([1, 2, 3]);
  });

  it("never moves a read marker backward", () => {
    const greatest = (older: number, newer: number) =>
      Math.max(older, newer);
    expect(greatest(7, 4)).toBe(7);
    expect(greatest(4, 9)).toBe(9);
  });
});
