import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const items = [
  {
    title: "Efficient Routing & Reduced Waste",
    text: "We offer solutions tailored to customer needs by integrating transportation, storage, inventory management and distribution processes, using an experienced team and modern technology.",
  },
  {
    title: "Smarter Infrastructure Usage",
    text: "Consolidated loads and optimised transfer centres mean fewer empty miles and better use of every vehicle on the road.",
  },
  {
    title: "Long-Term Operational Responsibility",
    text: "We plan for the long run — building dependable processes that keep performance high while lowering environmental impact.",
  },
];

export default function SustainableLogistics() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-800 sm:text-4xl">
            Driving sustainable logistics through smarter operations.
          </h2>
        </Reveal>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/images/trucks-highway.jpg"
              alt="Fleet of trucks on the road"
              className="h-full w-full object-cover"
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-sm border-l-2 border-red-600 pl-4 text-slate-600">
                We focus on efficient operations and long-term responsibility to reduce waste while
                maintaining reliable logistics performance.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Explore more
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>

            <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {items.map((item, idx) => {
                const isOpen = open === idx;
                return (
                  <div key={item.title}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-bold text-navy-800">{item.title}</span>
                      <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded ${isOpen ? "bg-red-600 text-white" : "bg-slate-100 text-navy-800"}`}>
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                          {isOpen ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
                        </svg>
                      </span>
                    </button>
                    <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
