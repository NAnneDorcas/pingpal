import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { appRoutes } from "./router";

describe("application routes", () => {
  it("shows the home page at the root route", () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Find your next playing partner.",
      }),
    ).toBeInTheDocument();
  });

  it("labels deferred feature routes as unavailable", () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/inbox"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", {
        name: "Private messaging is planned for a later milestone",
      }),
    ).toBeInTheDocument();
  });

  it("shows the player discovery page", () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/players"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "Find a player" }),
    ).toBeInTheDocument();
  });

  it("provides a not-found page for unknown routes", () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/unplanned-route"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "We could not find that page." }),
    ).toBeInTheDocument();
  });

  it("shows the registration form instead of a deferred registration page", () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/register"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", {
        name: "Create your PingPal account",
      }),
    ).toBeInTheDocument();
  });
});
