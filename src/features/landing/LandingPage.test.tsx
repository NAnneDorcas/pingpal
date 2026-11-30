import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import LandingPage from "./LandingPage";

describe("LandingPage", () => {
  it("shows the approved promise, cities, and every supported sport", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Find your next playing partner.",
      }),
    ).toBeInTheDocument();

    for (const city of ["Tallinn", "Riga", "Vilnius", "Helsinki"]) {
      expect(screen.getAllByText(new RegExp(city))).not.toHaveLength(0);
    }

    const supportedSports = screen.getByText(
      /Supported sports: Table Tennis, Tennis, Badminton, Padel, and Pickleball\./,
    );
    expect(supportedSports).toBeInTheDocument();
  });

  it("links deferred actions to honest milestone placeholders", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", { name: "Explore players" }),
    ).toHaveAttribute("href", "/players");
    expect(screen.getByRole("link", { name: "Join PingPal" })).toHaveAttribute(
      "href",
      "/register",
    );
    expect(screen.getByText(/No player listings or account features are available yet/))
      .toBeInTheDocument();
  });
});
