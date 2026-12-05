import { Link } from "react-router-dom";
import { company } from "../data/company";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden text-white">
      {/* Background photo */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-port.jpg"
          alt="Aerial view of a container port with cargo ships"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/85 to-navy-800/60" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-32 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-500 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Trusted logistics partner
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Your parcels, delivered <span className="text-brand-500">anywhere</span> in the world.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-200">
            {company.name} connects businesses and people across borders with fast, secure
            and transparent shipping — from a single parcel to full freight.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/track"
              className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-600"
            >
              Track a Parcel
            </Link>
            <Link
              to="/services"
              className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Our Services
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="ml-auto max-w-sm rounded-2xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur">
            <div className="rounded-xl bg-white p-6 text-navy-800 shadow-xl">
              <p className="text-sm font-semibold text-slate-500">Shipment overview</p>
              <div className="mt-4 space-y-4">
                {[
                  { label: "London, UK", sub: "Origin", tone: "bg-brand-500" },
                  { label: "In transit", sub: "Air freight", tone: "bg-amber-accent" },
                  { label: "Toronto, CA", sub: "Destination", tone: "bg-slate-300" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className={`h-3 w-3 rounded-full ${row.tone}`} />
                    <div>
                      <p className="text-sm font-semibold">{row.label}</p>
                      <p className="text-xs text-slate-500">{row.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-brand-500" />
              </div>
              <p className="mt-2 text-xs text-slate-400">Illustrative example</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
