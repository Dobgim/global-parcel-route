import { Link } from "react-router-dom";
import { services } from "../data/services";
import { serviceIcons } from "./Icons";
import Reveal from "./Reveal";

interface ServicesProps {
  showAll?: boolean;
}

export default function Services({ showAll = false }: ServicesProps) {
  const list = showAll ? services : services.slice(0, 3);

  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">What we do</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Logistics services built around you
          </h2>
          <p className="mt-4 text-slate-600">
            From urgent documents to full freight, we offer flexible shipping options designed to
            keep your goods moving reliably across the globe.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, idx) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal
                as="article"
                key={service.title}
                delay={(idx % 3) * 110}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand-600 shadow">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-navy-800">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {!showAll && (
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
            >
              View all services
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
