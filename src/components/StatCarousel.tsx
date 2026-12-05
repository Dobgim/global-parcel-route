import { useEffect, useState } from "react";

interface Slide {
  label: string;
  value: string;
  text: string;
}

const slides: Slide[] = [
  {
    label: "Hourly Processing Capacity",
    value: "250,000",
    text: "We integrate transfer centres with technology and process approximately 250,000 packages per hour, reaching over 2.5 million addresses per day.",
  },
  {
    label: "Destinations Served",
    value: "180+",
    text: "Our network connects major markets across every region, moving freight by air, sea, road and rail to more than 180 countries.",
  },
  {
    label: "On-Time Delivery",
    value: "99.2%",
    text: "Dependable performance you can plan around — the vast majority of shipments arrive within their estimated window.",
  },
];

export default function StatCarousel() {
  const [i, setI] = useState(0);

  const go = (dir: number) => setI((prev) => (prev + dir + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(() => setI((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[i];

  return (
    <section className="relative overflow-hidden bg-white py-20">
      {/* faint dotted world backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#0e2a47 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-navy-800">{slide.label}</p>

        <div className="mt-4 flex items-center justify-center gap-6 sm:gap-10">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-navy-800 transition hover:bg-slate-200"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          </button>

          <p
            key={i}
            className="font-display text-5xl font-extrabold text-red-600 sm:text-7xl"
            style={{ animation: "gpr-fade-up 0.5s ease" }}
          >
            {slide.value}
          </p>

          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-navy-800 transition hover:bg-slate-200"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>

        <p className="mx-auto mt-5 max-w-xl text-slate-500">{slide.text}</p>

        <div className="mt-6 flex justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-red-600" : "w-2 bg-slate-300"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
