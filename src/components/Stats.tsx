import { stats } from "../data/company";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

export default function Stats() {
  return (
    <section className="bg-white pt-16 pb-6">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-1 ring-slate-100 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 110}
              className="bg-white px-6 py-8 text-center"
            >
              <p className="text-3xl font-extrabold text-navy-800">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Figures shown are placeholders — update them in <code>src/data/company.ts</code> with your real numbers.
        </p>
      </div>
    </section>
  );
}
