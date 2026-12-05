import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const props = [
  {
    title: "Tracked Every Step",
    text: "Follow your shipment's checkpoints from pickup to delivery, updated as it moves through our network.",
    path: "M12 21s-7-5.2-7-11a7 7 0 0114 0c0 5.8-7 11-7 11z M12 7a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    title: "24/7 Rapid Support",
    text: "Customer support by live chat, phone and email keeps you informed whenever you need it.",
    path: "M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2",
  },
  {
    title: "Worldwide Coverage",
    text: "Air, sea, road and rail freight connect you with destinations around the world.",
    path: "M12 2a10 10 0 100 20 10 10 0 000-20z M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z",
  },
  {
    title: "Secure & Transparent",
    text: "Careful handling, clear invoices and no hidden fees on any shipment.",
    path: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4",
  },
];

export default function ValueProps() {
  return (
    <section className="relative overflow-hidden bg-navy-800 py-20 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "26px 26px" }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Why Global Parcel Route</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Unique value propositions</h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {props.map((p) => (
              <div key={p.title}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-red-400">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p.path} /></svg>
                </span>
                <h3 className="mt-3 font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.text}</p>
              </div>
            ))}
          </div>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Get a free shipping quote
          </Link>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img src="/images/warehouse-team.jpg" alt="Logistics facility operations" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-xl bg-white px-5 py-3 text-navy-800 shadow-lg">
            <p className="text-xl font-extrabold leading-none text-red-600">24/7</p>
            <p className="text-xs font-medium text-slate-500">Support &amp; status updates</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
