import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Avatar from "./Avatar";

describe("Avatar", () => {
  it("renders dynamic grapheme initials", () => {
    render(<Avatar displayName="  anne   dorcas  " />);
    expect(screen.getByRole("img", { name: "anne dorcas avatar" })).toHaveTextContent("AD");
  });

  it("renders a generic fallback for missing names", () => {
    render(<Avatar displayName="   " />);
    expect(screen.getByRole("img", { name: "Player avatar" })).toHaveTextContent("P");
  });

  it("preserves accented and non-Latin initials", () => {
    const { rerender } = render(<Avatar displayName="Élodie García" />);
    expect(screen.getByRole("img")).toHaveTextContent("ÉG");

    rerender(<Avatar displayName="李 雷" />);
    expect(screen.getByRole("img")).toHaveTextContent("李雷");
  });
});
