import Reveal from "./Reveal";

// Each region shows a representative flag. (Africa removed per request.)
const regions = [
  { name: "North America", flag: "/images/flags/north-america.png" },
  { name: "Latin America", flag: "/images/flags/latin-america.png" },
  { name: "Europe", flag: "/images/flags/europe.png" },
  { name: "Middle East", flag: "/images/flags/middle-east.png" },
  { name: "Asia Pacific", flag: "/images/flags/asia-pacific.png" },
  { name: "Oceania", flag: "/images/flags/oceania.png" },
  { name: "Caribbean", flag: "/images/flags/caribbean.png" },
];

export default function Coverage() {
  return (
    <section id="coverage" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Where we ship</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-navy-800 sm:text-5xl">
            Global coverage, local care
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Our routes reach major markets across every region. Wherever your shipment needs to go,
            we help it get there.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {regions.map((r, i) => (
            <Reveal
              key={r.name}
              delay={(i % 4) * 90}
              className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 px-5 py-5 transition hover:border-brand-200 hover:bg-white hover:shadow-md"
            >
              <img
                src={r.flag}
                alt={`${r.name} flag`}
                className="h-9 w-12 shrink-0 rounded object-cover shadow-sm ring-1 ring-black/5"
              />
              <span className="text-lg font-bold text-navy-800">{r.name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
