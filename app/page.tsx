const tags = [
  "meeting",
  "appointment",
  "checkin",
  "trigger",
  "substance",
  "sleep",
  "routine",
  "connection",
  "isolation",
  "medication",
  "stability",
  "risk",
];

const layers = [
  {
    title: "Continuity Layer",
    body: "Runs scheduled check-ins, detects silence windows, and tracks reconnection after disruptions.",
  },
  {
    title: "Persona Layer",
    body: "Rotates support styles to reduce notification blindness while keeping messages non-judgmental.",
  },
  {
    title: "Memory Layer",
    body: "Stores structured, longitudinal logs that remain transparent and user-readable.",
  },
  {
    title: "Safety Layer",
    body: "Maintains boundaries: no diagnosis, no autonomous emergency outreach, no clinical claims.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f4f2ea] text-[#1b1a16]">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.18em] text-[#8b7355]">Open Source MVP</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">Continuity</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#4d4437]">
          Behavioral continuity infrastructure for addiction recovery support, accountability, and longitudinal reflection between appointments and meetings.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-6 pb-12 md:grid-cols-2">
        {layers.map((layer) => (
          <article key={layer.title} className="rounded-xl border border-[#d8cfbf] bg-white p-6">
            <h2 className="text-xl font-medium">{layer.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#4f4639]">{layer.body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h3 className="text-sm uppercase tracking-[0.14em] text-[#8b7355]">Recovery Tag Taxonomy</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[#cfc4b1] bg-[#faf7f1] px-3 py-1 text-sm text-[#3d3427]">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
