import site from "../../data/site.json";

export function MinistriesSection() {
  return (
    <section id="ministries" className="mx-auto max-w-6xl px-4 py-20">
      <h2
        className="text-center text-3xl font-bold tracking-tight"
        style={{ color: "var(--color-text)" }}
      >
        Ministries
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {site.ministries.map((m) => (
          <article
            key={m.title}
            className="rounded-xl border p-6"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <h3
              className="text-lg font-semibold"
              style={{ color: "var(--color-text)" }}
            >
              {m.title}
            </h3>
            <p
              className="mt-2 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              {m.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
