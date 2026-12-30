import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faChevronDown,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

const MINISTRY_LINKS = [
  { to: "/kids", label: "Kids Ministry" },
  { to: "/youth", label: "Youth Ministry" },
  { to: "/womens", label: "Women's Ministry" },
  { to: "/mens", label: "Men's Ministry" },
  { to: "/outreach", label: "Outreach Programs" },
  { to: "/seniors", label: "Seniors Ministry" },
  { to: "/bible-study", label: "Bible Study" },
];

const NAV_LINKS = [
  { to: "/new-here", label: "New Here" },
  { to: "/sermons", label: "Sermons" },
  { to: "/about-us", label: "About Us" },
  { to: "/contact-us", label: "Contact Us" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [ministriesOpen, setMinistriesOpen] = useState(false);
  const [mobileMinistriesOpen, setMobileMinistriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMinistriesOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMinistriesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        {/* Clicking the logo returns visitors to the home page */}
        <Link
          to="/"
          aria-label={`${site.siteName} — Home`}
          className="flex shrink-0 items-center transition hover:opacity-90"
        >
          <img
            src="/assets/images/hpc-logo.svg"
            alt={`${site.siteName} logo`}
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium md:flex"
          style={{ color: "var(--color-text-muted)" }}
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMinistriesOpen((prev) => !prev)}
              aria-expanded={ministriesOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 hover:opacity-80"
            >
              <span>Ministries</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`h-3.5 w-3.5 transition-transform ${
                  ministriesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {ministriesOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-52 rounded-xl border py-2 shadow-lg"
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                }}
              >
                {MINISTRY_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    role="menuitem"
                    onClick={() => setMinistriesOpen(false)}
                    className="block px-4 py-2 text-sm hover:opacity-80"
                    style={{ color: "var(--color-text)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:opacity-80">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/contact-us"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text)",
            }}
          >
            <FontAwesomeIcon
              icon={open ? faXmark : faBars}
              className="h-4 w-4"
              aria-hidden="true"
            />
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
            <li>
              <button
                type="button"
                onClick={() => setMobileMinistriesOpen((prev) => !prev)}
                aria-expanded={mobileMinistriesOpen}
                className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left hover:opacity-80"
              >
                <span>Ministries</span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`h-3.5 w-3.5 transition-transform ${
                    mobileMinistriesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileMinistriesOpen && (
                <ul
                  className="mt-1 ml-3 flex flex-col gap-1 border-l pl-3"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  {MINISTRY_LINKS.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={() => {
                          setOpen(false);
                          setMobileMinistriesOpen(false);
                        }}
                        className="block rounded-lg px-2 py-1.5 text-sm hover:opacity-80"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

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
                href="/contact-us"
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
