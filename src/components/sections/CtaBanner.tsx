export function CtaBanner() {
  return (
    <section
      className="px-4 py-16 text-center"
      style={{
        backgroundColor: "var(--color-secondary)",
        color: "var(--color-on-secondary)",
      }}
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-bold sm:text-3xl">
          We would love to meet you this Sunday
        </h2>
        <p className="mt-3 text-sm opacity-90 sm:text-base">
          Join us in Hamilton for worship, teaching, and fellowship.
        </p>
        <a
          href="#footer"
          className="mt-6 inline-block rounded-lg px-6 py-3 text-sm font-semibold transition hover:opacity-90"
          style={{
            backgroundColor: "var(--color-surface)",
            color: "var(--color-secondary)",
          }}
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
