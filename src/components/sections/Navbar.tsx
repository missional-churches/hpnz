import { Link } from "react-router-dom";
import site from "../../data/site.json";

export function Navbar() {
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
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium md:flex"
          style={{ color: "var(--color-text-muted)" }}
        >
          <Link to="/kids" className="hover:opacity-80">
            Kids
          </Link>
          <Link to="/youth" className="hover:opacity-80">
            Youth
          </Link>
          <Link to="/seniors" className="hover:opacity-80">
            Seniors
          </Link>
          <Link to="/bible-study" className="hover:opacity-80">
            Bible Study
          </Link>
          <Link to="/sermons" className="hover:opacity-80">
            Sermons
          </Link>
        </nav>
        <a
          href="/#footer"
          className="rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-on-primary)",
          }}
        >
          Plan a Visit
        </a>
      </div>
    </header>
  );
}
