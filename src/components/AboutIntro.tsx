import { Link } from "react-router-dom";
import { company } from "../data/company";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";

const highlights = [
  "Air, sea, road & rail freight",
  "Warehousing & fulfilment",
  "Customs & documentation",
  "Live shipment tracking",
];

export default function AboutIntro() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src="/images/warehouse-pallet.jpg"
              alt="Our warehouse operations"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Experience badge */}
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-brand-500 px-6 py-5 text-white shadow-lg sm:block">
            <p className="text-3xl font-extrabold leading-none">Since</p>
            <p className="text-3xl font-extrabold leading-none">{company.foundedYear}</p>
            <p className="mt-1 text-xs font-medium text-white/80">Delivering worldwide</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">About us</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Bridging businesses to the world
          </h2>
          <p className="mt-4 text-slate-600">
            {company.name} is a global logistics and freight company. We move parcels and cargo by
            air, sea, road and rail, backed by warehousing, customs support and transparent tracking
            from pickup to delivery.
          </p>
          <p className="mt-4 text-slate-600">
            Whether you're shipping a single parcel or managing a full supply chain, our team keeps
            your goods moving safely, on time and with clear communication at every step.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h} className="flex items-center gap-2.5 text-sm font-medium text-navy-800">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {h}
              </div>
            ))}
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
          >
            Learn more about us
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
