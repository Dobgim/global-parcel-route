import TrackForm from "../components/TrackForm";

export default function TrackPage() {
  return (
    <section className="bg-slate-50 pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Track &amp; trace</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Track your shipment
          </h1>
          <p className="mt-4 text-slate-600">
            Enter your tracking number below to see the latest status of your parcel.
          </p>
        </div>
        <div className="mt-10">
          <TrackForm />
        </div>
      </div>
    </section>
  );
}
