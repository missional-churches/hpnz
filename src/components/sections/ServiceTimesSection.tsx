import site from "../../data/site.json";

export function ServiceTimesSection() {
  return (
    <section
      id="services"
      className="border-y px-4 py-20"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-center text-3xl font-bold tracking-tight"
          style={{ color: "var(--color-text)" }}
        >
          Service Times
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {site.serviceTimes.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border p-6"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-bg)",
              }}
            >
              <h3
                className="text-lg font-semibold"
                style={{ color: "var(--color-primary)" }}
              >
                {item.title}
              </h3>
              <p
                className="mt-1 text-xl font-bold"
                style={{ color: "var(--color-text)" }}
              >
                {item.time}
              </p>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--color-text-muted)" }}
              >
                {item.details}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
