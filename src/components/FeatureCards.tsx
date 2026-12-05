import Reveal from "./Reveal";

const features = [
  {
    title: "Real-World Logistics Expertise",
    text: "Hands-on teams with practical experience, managing shipments through proven operational workflows.",
    path: "M12 2a10 10 0 100 20 10 10 0 000-20z M12 8a4 4 0 100 8 4 4 0 000-8z M12 2v4M12 18v4M2 12h4M18 12h4",
  },
  {
    title: "Clear, Responsive Communication",
    text: "Transparent updates and fast support, keeping you informed at every stage of delivery.",
    path: "M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1H9l-4 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z",
  },
  {
    title: "Consistent, Reliable Execution",
    text: "Accurate handling and dependable performance you can trust, shipment after shipment.",
    path: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z M3.3 7l8.7 5 8.7-5M12 22V12",
  },
  {
    title: "Focused On Getting It Right",
    text: "We prioritise precision, accountability and attention to detail — because in logistics, small mistakes matter.",
    path: "M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6-6.3 4.6 2.3-7.2-6-4.4h7.6z",
  },
];

export default function FeatureCards() {
  return (
    <section className="relative overflow-hidden bg-white pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#0e2a47 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 100}
            className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-600/10 text-red-600">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={f.path} />
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-bold text-navy-800">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
