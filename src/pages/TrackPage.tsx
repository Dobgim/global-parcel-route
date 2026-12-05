import PageHeader from "../components/PageHeader";
import TrackForm from "../components/TrackForm";

export default function TrackPage() {
  return (
    <>
      <PageHeader
        eyebrow="Track & trace"
        title="Track your shipment"
        subtitle="Enter your tracking number to see the latest status of your parcel."
        image="/images/van-delivery-team.jpg"
      />
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <TrackForm />
        </div>
      </section>
    </>
  );
}
