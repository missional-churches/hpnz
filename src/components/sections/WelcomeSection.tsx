import site from "../../data/site.json";

export function WelcomeSection() {
  return (
    <section id="welcome" className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2
            className="text-3xl font-bold tracking-tight"
            style={{ color: "var(--color-text)" }}
          >
            A place to belong in Hamilton
          </h2>
          <p
            className="mt-4 leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            Whether you are exploring faith for the first time or looking for a
            church family, you are welcome at {site.siteName}. Come as you are
            this Sunday.
          </p>
        </div>
        <div
          className="flex aspect-video items-center justify-center rounded-2xl border text-sm"
          style={{
            backgroundColor: "var(--color-surface)",
            borderColor: "var(--color-border)",
            color: "var(--color-text-muted)",
          }}
        >
          Add image to public/assets/images/welcome.jpg
        </div>
      </div>
    </section>
  );
}
