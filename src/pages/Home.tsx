import Hero from "../components/Hero";
import StatCarousel from "../components/StatCarousel";
import FeatureCards from "../components/FeatureCards";
import AboutIntro from "../components/AboutIntro";
import SustainableLogistics from "../components/SustainableLogistics";
import Services from "../components/Services";
import Industries from "../components/Industries";
import ServicesForBusiness from "../components/ServicesForBusiness";
import ValueProps from "../components/ValueProps";
import Coverage from "../components/Coverage";
import Testimonials from "../components/Testimonials";
import QuoteForm from "../components/QuoteForm";
import NewsPreview from "../components/NewsPreview";
import FAQ from "../components/FAQ";
import CTABand from "../components/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <StatCarousel />
      <FeatureCards />
      <AboutIntro />
      <SustainableLogistics />
      <Services />
      <Industries />
      <ServicesForBusiness />
      <ValueProps />
      <Coverage />
      <Testimonials />
      <QuoteForm />
      <NewsPreview />
      <FAQ />
      <CTABand />
    </>
  );
}
