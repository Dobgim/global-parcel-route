import PageHeader from "../components/PageHeader";
import Services from "../components/Services";
import ServicesForBusiness from "../components/ServicesForBusiness";
import ValueProps from "../components/ValueProps";
import FAQ from "../components/FAQ";
import CTABand from "../components/CTABand";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Shipping and logistics, end to end"
        subtitle="Flexible solutions for every kind of shipment — from a single express parcel to international freight and full-scale fulfilment."
        image="/images/containers-yard.jpg"
      />
      <Services showAll />
      <ServicesForBusiness />
      <ValueProps />
      <FAQ />
      <CTABand />
    </>
  );
}
