import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";

const points = [
  {
    title: "Real-time visibility",
    text: "Follow every shipment from pickup to delivery with clear status updates at each step.",
  },
  {
    title: "Global network",
    text: "A connected network of partners and routes lets us reach destinations on every continent.",
  },
  {
    title: "Secure handling",
    text: "Careful processes and optional insurance keep your goods protected throughout the journey.",
  },
  {
    title: "Honest pricing",
    text: "Transparent quotes with no hidden fees — you know the cost before you ship.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Why choose us</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            A logistics partner you can rely on
          </h2>
          <p className="mt-4 text-slate-600">
            We combine dependable operations with clear communication, so you always know where your
            shipment is and when it will arrive.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.title} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy-800">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="overflow-hidden rounded-2xl bg-navy-800 p-8 text-white shadow-xl">
            <h3 className="text-xl font-bold">How shipping works</h3>
            <ol className="mt-6 space-y-6">
              {[
                { n: "1", t: "Book your shipment", d: "Request a quote and schedule a pickup that suits you." },
                { n: "2", t: "We collect & process", d: "Your parcel is picked up, checked and prepared for transit." },
                { n: "3", t: "In transit", d: "Your goods move along the fastest reliable route to their destination." },
                { n: "4", t: "Delivered", d: "Safe last-mile delivery, with confirmation on arrival." },
              ].map((step) => (
                <li key={step.n} className="flex gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold">
                    {step.n}
                  </span>
                  <div>
                    <p className="font-semibold">{step.t}</p>
                    <p className="mt-0.5 text-sm text-slate-300">{step.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
