import { useState } from "react";
import { Link } from "react-router";

const links = [
  { to: "/players", label: "Discover" },
  { to: "/inbox", label: "Inbox" },
  { to: "/login", label: "Log in" },
];

export default function PrimaryNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <nav aria-label="Primary navigation" className="relative">
      <ul className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <li key={link.to}>
            <Link className="nav-link" to={link.to}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        aria-controls="mobile-navigation"
        aria-expanded={mobileMenuOpen}
        className="rounded-lg border border-control-border px-4 py-2 font-semibold text-ink md:hidden"
        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        {mobileMenuOpen ? "Close menu" : "Menu"}
      </button>

      <ul
        className="absolute right-0 top-full z-10 mt-2 min-w-48 rounded-xl border border-divider bg-surface p-3 shadow-lg md:hidden"
        hidden={!mobileMenuOpen}
        id="mobile-navigation"
      >
        {links.map((link) => (
          <li key={link.to}>
            <Link
              className="block rounded-lg px-3 py-3 font-semibold text-ink hover:bg-canvas"
              onClick={closeMobileMenu}
              to={link.to}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
