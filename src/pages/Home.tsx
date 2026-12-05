import Hero from "../components/Hero";
import Stats from "../components/Stats";
import AboutIntro from "../components/AboutIntro";
import Services from "../components/Services";
import Industries from "../components/Industries";
import WhyUs from "../components/WhyUs";
import Coverage from "../components/Coverage";
import Testimonials from "../components/Testimonials";
import NewsPreview from "../components/NewsPreview";
import FAQ from "../components/FAQ";
import CTABand from "../components/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutIntro />
      <Services />
      <Industries />
      <WhyUs />
      <Coverage />
      <Testimonials />
      <NewsPreview />
      <FAQ />
      <CTABand />
    </>
  );
}
