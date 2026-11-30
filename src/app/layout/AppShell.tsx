import { Link, Outlet } from "react-router";
import PrimaryNavigation from "./PrimaryNavigation";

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
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 sm:py-12" id="main-content">
        <Outlet />
      </main>
      <footer className="border-t border-divider bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-5 text-sm text-muted-ink sm:px-8">
          PingPal is in development. Features are introduced in approved milestones.
        </div>
      </footer>
    </div>
  );
}
