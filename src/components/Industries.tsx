import { industries } from "../data/content";
import Reveal from "./Reveal";

const paths: Record<string, string> = {
  cart: "M6 6h15l-1.5 9h-12z M6 6 5 3H2 M9 20a1 1 0 100-2 1 1 0 000 2z M18 20a1 1 0 100-2 1 1 0 000 2z",
  store: "M3 9l1.5-5h15L21 9 M4 9v11h16V9 M9 20v-6h6v6",
  factory: "M2 20h20 M4 20V9l5 3V9l5 3V9l5 3v8 M8 20v-4 M16 20v-4",
  health: "M12 21s-7-4.3-7-9.5A3.5 3.5 0 0112 8a3.5 3.5 0 017 3.5c0 5.2-7 9.5-7 9.5z M12 9v4 M10 11h4",
  car: "M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11 M5 11h14v5H5z M7 16v2 M17 16v2",
  food: "M4 3v7a3 3 0 006 0V3 M7 3v18 M17 3c-1.5 0-3 2-3 5s1.5 4 3 4v9",
};

export default function Industries() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Industries</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Trusted across industries
          </h2>
          <p className="mt-4 text-slate-600">
            From online stores to manufacturers, we tailor our shipping and logistics to the needs of
            every sector we serve.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map((ind, i) => (
            <Reveal
              key={ind.name}
              delay={i * 80}
              className="flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={paths[ind.icon]} />
                </svg>
              </span>
              <span className="text-sm font-semibold text-navy-800">{ind.name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
