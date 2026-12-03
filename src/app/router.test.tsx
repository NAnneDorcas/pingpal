import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import AuthProvider from "../features/auth/AuthProvider";
import AppShell from "./layout/AppShell";
import { appRoutes } from "./router";

afterEach(() => {
  vi.unstubAllEnvs();
});

function BrokenRoute(): ReactNode {
  throw new Error("Test-only route failure");
}

describe("application routes", () => {
  it("shows the home page at the root route", async () => {
    const router = createMemoryRouter(appRoutes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Find your next playing partner.",
      }),
    ).toBeInTheDocument();
  });

  it("protects the messaging inbox route", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/inbox"],
    });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", { name: "Log in to PingPal" }),
    ).toBeInTheDocument();
  });

  it("shows the player discovery page", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/players"],
    });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", { name: "Find a player" }),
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

  it("shows a clear recovery action when route content fails to render", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: (
            <AuthProvider>
              <AppShell />
            </AuthProvider>
          ),
          children: [{ index: true, element: <BrokenRoute /> }],
        },
      ],
      { initialEntries: ["/"] },
    );
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We could not load this page.",
    );
    expect(screen.getByRole("button", { name: "Refresh page" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Go to home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("shows the registration form instead of a deferred registration page", async () => {
    const router = createMemoryRouter(appRoutes, {
      initialEntries: ["/register"],
    });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", {
        name: "Create your PingPal account",
      }),
    ).toBeInTheDocument();
  });
});
