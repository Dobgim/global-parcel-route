import { Link } from "react-router-dom";

/** Full-width call-to-action band with a logistics background image. */
export default function CTABand() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/trucks-highway.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/80" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center text-white">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ready to ship with confidence?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-200">
          Get a quote, book a pickup, or track an existing shipment. Our team is ready to help your
          goods reach their destination safely and on time.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600"
          >
            Request a quote
          </Link>
          <Link
            to="/track"
            className="rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Track a parcel
          </Link>
        </div>
      </div>
    </section>
  );
}
