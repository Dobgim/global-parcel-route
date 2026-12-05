import PageHeader from "../components/PageHeader";
import Contact from "../components/Contact";
import QuoteForm from "../components/QuoteForm";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's get your shipment moving"
        subtitle="Request a quote, book a pickup, or ask us anything about shipping and logistics."
        image="/images/van-delivery-team.jpg"
      />
      <Contact />
      <QuoteForm />
    </>
  );
}
