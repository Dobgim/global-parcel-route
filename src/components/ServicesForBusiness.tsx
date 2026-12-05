import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const tags = [
  "Freight & Transportation",
  "Warehousing & Fulfilment",
  "Supply Chain Management",
  "Dedicated Logistics Support",
];

export default function ServicesForBusiness() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex items-center gap-4">
          <span className="hidden h-0.5 flex-1 bg-gradient-to-r from-transparent to-red-600 sm:block" />
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-800 sm:text-4xl">
              Logistics services built for every business.
            </h2>
            <p className="mt-3 text-slate-500">
              Flexible logistics solutions designed for businesses of all sizes, from growing brands
              to global operations.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-12 overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-navy-800">Services for businesses</h3>
              <p className="mt-3 text-slate-600">
                End-to-end logistics solutions for companies managing regular shipments, bulk
                transportation and complex supply chains.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                View business solutions
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
              <p className="mt-8 text-xs font-semibold uppercase tracking-wide text-slate-500">Services included:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-navy-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="min-h-64 overflow-hidden">
              <img
                src="/images/warehouse-pallet.jpg"
                alt="Logistics professional managing warehouse operations"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
