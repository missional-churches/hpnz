import { Link } from "react-router-dom";
import { ArrowLeft, Users, UserCheck, Shield } from "lucide-react";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

export function LeadershipPage() {
  const { leadership } = site;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1" style={{ backgroundColor: "var(--color-bg)" }}>
        <section
          className="relative overflow-hidden px-4 pt-20 pb-28 text-center"
          style={{
            backgroundColor: "var(--color-primary-dark)",
            color: "var(--color-on-primary)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 60%, var(--color-bg) 100%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight drop-shadow-sm sm:text-5xl">
              {leadership.title}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-95 drop-shadow-sm sm:text-lg">
              {leadership.subtitle}
            </p>
          </div>
        </section>

        <section className="relative z-10 mx-auto -mt-12 max-w-5xl space-y-10 px-4 pb-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
            style={{ color: "var(--color-primary)" }}
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          {/* Meet Our Pastor */}
          <div
            className="rounded-2xl border p-8 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <UserCheck
                className="h-5 w-5 shrink-0"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-2xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                Meet Our Pastor
              </h2>
            </div>

            <div className="mt-6">
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--color-primary)" }}
              >
                {leadership.pastor.role}
              </p>
              <h3
                className="mt-1 text-xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                {leadership.pastor.name}
              </h3>
              <p
                className="mt-3 leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                {leadership.pastor.bio}
              </p>
            </div>
          </div>

          {/* Our Church Elders */}
          <div
            className="rounded-2xl border p-8 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <Users
                className="h-5 w-5 shrink-0"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-2xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                Our Church Elders
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {leadership.elders.map((elder) => (
                <div
                  key={elder.name}
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {elder.role}
                  </p>
                  <p
                    className="mt-1 text-lg font-semibold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {elder.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* HPC Incorporated Society Executives */}
          <div
            className="rounded-2xl border p-8 shadow-sm"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <Shield
                className="h-5 w-5 shrink-0"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-2xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                HPC Incorporated Society Executives
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.executives.map((exec) => (
                <div
                  key={exec.role}
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {exec.role}
                  </p>
                  <p
                    className="mt-1 text-base font-medium"
                    style={{
                      color: exec.name
                        ? "var(--color-text)"
                        : "var(--color-text-muted)",
                    }}
                  >
                    {exec.name || "To be announced"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
