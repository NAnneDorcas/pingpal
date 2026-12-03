import { Component, Suspense, type ReactNode } from "react";
import { Link, Outlet } from "react-router";
import PrimaryNavigation from "./PrimaryNavigation";

class RouteContentBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    console.error("PingPal could not render a page.");
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          aria-labelledby="page-error-title"
          className="mx-auto max-w-xl py-12 text-center"
          role="alert"
        >
          <h1 className="text-2xl font-bold" id="page-error-title">
            We could not load this page.
          </h1>
          <p className="mt-3 text-muted-ink">
            Refresh the page to try again, or return to PingPal home.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              className="rounded-lg bg-primary px-4 py-2 font-semibold text-white"
              onClick={() => window.location.reload()}
              type="button"
            >
              Refresh page
            </button>
            <Link
              className="rounded-lg border border-control-border px-4 py-2 font-semibold text-primary"
              to="/"
            >
              Go to home
            </Link>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

export default function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="border-b border-divider bg-surface">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            aria-label="PingPal home"
            className="text-2xl font-bold tracking-tight text-primary"
            to="/"
          >
            PingPal
          </Link>
          <PrimaryNavigation />
        </div>
      </header>
      <main
        className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 sm:py-12"
        id="main-content"
      >
        <RouteContentBoundary>
          <Suspense
            fallback={
              <div
                aria-busy="true"
                aria-live="polite"
                className="py-12 text-center"
                role="status"
              >
                Loading page...
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </RouteContentBoundary>
      </main>
      <footer className="border-t border-divider bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-5 text-sm text-muted-ink sm:px-8">
          PingPal is in development. Features are introduced in approved milestones.
        </div>
      </footer>
    </div>
  );
}
