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
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <img src="/images/trucks-highway.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">Testimonials</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            What our customers say
          </h2>
          <p className="mt-4 text-slate-300">
            Sample testimonials — replace them with real reviews in <code>src/data/content.ts</code>.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 120}
              className="flex flex-col rounded-2xl bg-white/5 p-7 ring-1 ring-white/10 backdrop-blur"
            >
              <Stars />
              <p className="mt-4 flex-1 text-slate-200">“{t.quote}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                  {t.initials}
                </span>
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
