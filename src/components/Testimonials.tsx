import { testimonials } from "../data/content";
import Reveal from "./Reveal";

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-accent" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-navy-800 py-20 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <img src="/images/hero-port.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Testimonials</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">What our partners say about us</h2>
            <p className="mt-3 text-slate-300">
              Sample feedback — replace it with real reviews in <code>src/data/content.ts</code>.
            </p>
          </Reveal>
          <Reveal delay={120} className="flex items-center gap-4">
            <p className="font-display text-6xl font-extrabold leading-none">98<span className="align-top text-2xl text-red-500">%</span></p>
            <p className="max-w-[9rem] text-sm font-semibold leading-tight text-slate-200">Client satisfaction across logistics operations</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 120}
              className="flex flex-col rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 backdrop-blur"
            >
              <Stars />
              <p className="mt-4 flex-1 text-slate-200">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.image} alt={t.name} loading="lazy" className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
