import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import site from "../../data/site.json";

const NAV_LINKS = [
  { to: "/kids", label: "Kids" },
  { to: "/youth", label: "Youth" },
  { to: "/seniors", label: "Seniors" },
  { to: "/bible-study", label: "Bible Study" },
  { to: "/sermons", label: "Sermons" },
  { to: "/team", label: "Team" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          to="/"
          className="text-lg font-bold tracking-tight"
          style={{ color: "var(--color-primary)" }}
        >
          {site.shortName}
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium md:flex"
          style={{ color: "var(--color-text-muted)" }}
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:opacity-80">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#footer"
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-90 sm:inline-block"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-on-primary)",
            }}
          >
            Plan a Visit
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="inline-flex items-center justify-center rounded-lg border p-2 md:hidden"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text)",
            }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown navigation */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-4 md:hidden"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
          }}
        >
          <ul
            className="flex flex-col gap-3 text-sm font-medium"
            style={{ color: "var(--color-text)" }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-1.5 hover:opacity-80"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/#footer"
                onClick={() => setOpen(false)}
                className="mt-1 inline-block w-full rounded-lg px-4 py-2 text-center font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                }}
              >
                Plan a Visit
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
