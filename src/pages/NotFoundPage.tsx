import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1
        className="text-6xl font-bold"
        style={{ color: "var(--color-primary)" }}
      >
        404
      </h1>
      <p
        className="mt-3 text-base"
        style={{ color: "var(--color-text-muted)" }}
      >
        Sorry, we could not find that page.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg px-5 py-2.5 text-sm font-semibold"
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-on-primary)",
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}
