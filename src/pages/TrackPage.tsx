import PageHeader from "../components/PageHeader";
import TrackForm from "../components/TrackForm";
import Reveal from "../components/Reveal";

const cards = [
  {
    title: "Every checkpoint",
    text: "See each pickup, hub and hand-over as our team logs it along the way.",
    path: "M5 12l5 5L20 7",
  },
  {
    title: "Clear status",
    text: "Know exactly where your shipment stands at each stage of its journey.",
    path: "M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2",
  },
  {
    title: "Delivery estimate",
    text: "Know when to expect it, based on the service and route.",
    path: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  },
];

export default function TrackPage() {
  return (
    <>
      <PageHeader
        eyebrow="Track & trace"
        title="Track your shipment"
        subtitle="Enter your tracking number to see the latest status and full checkpoint history of your delivery."
        image="/images/van-delivery-team.jpg"
      />
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <TrackForm />

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal
                key={c.title}
                delay={i * 110}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-600/10 text-red-600">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={c.path} /></svg>
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-800">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
