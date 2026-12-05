import Reveal from "./Reveal";

const regions = [
  "North America",
  "Latin America",
  "Europe",
  "Africa",
  "Middle East",
  "Asia Pacific",
  "Oceania",
  "Caribbean",
];

export default function Coverage() {
  return (
    <section id="coverage" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Where we ship</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Global coverage, local care
          </h2>
          <p className="mt-4 text-slate-600">
            Our routes reach major markets across every region. Wherever your shipment needs to go,
            we help it get there.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {regions.map((r, i) => (
            <Reveal
              key={r}
              delay={(i % 4) * 90}
              className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-6 text-center text-sm font-semibold text-navy-800 transition hover:border-brand-200 hover:bg-white hover:shadow-sm"
            >
              {r}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
