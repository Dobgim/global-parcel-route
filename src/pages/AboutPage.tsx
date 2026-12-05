import PageHeader from "../components/PageHeader";
import Stats from "../components/Stats";
import FeatureCards from "../components/FeatureCards";
import Testimonials from "../components/Testimonials";
import CTABand from "../components/CTABand";
import { company } from "../data/company";
import { CheckIcon } from "../components/Icons";

const values = [
  { title: "Reliability", text: "We do what we say — parcels handled with care and delivered on schedule." },
  { title: "Transparency", text: "Clear pricing and honest updates at every stage of the journey." },
  { title: "Global reach", text: "A connected network that moves goods across borders with ease." },
  { title: "People first", text: "Friendly support that treats every shipment as if it were our own." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={`Moving the world, one parcel at a time`}
        subtitle={`${company.name} is a logistics company built on reliable delivery, clear communication and a genuine care for the goods we carry.`}
        image="/images/warehouse-team.jpg"
      />

      {/* Story */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/team-handshake.jpg" alt="Our team collaborating" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Who we are</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
              A logistics partner focused on getting it right
            </h2>
            <p className="mt-4 text-slate-600">
              We help businesses and individuals send parcels and freight across the city and around
              the world. From the first pickup to the final doorstep, our focus is simple: move your
              goods safely, keep you informed, and deliver on time.
            </p>
            <p className="mt-4 text-slate-600">
              Replace this text with your real company story in <code>src/pages/AboutPage.tsx</code>.
            </p>
            <ul className="mt-6 space-y-3">
              {["Dedicated support team", "Secure, careful handling", "Transparent, upfront pricing"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-navy-800">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Stats />

      {/* Values */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Our values</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
              What we stand for
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                <h3 className="text-lg font-bold text-navy-800">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureCards />
      <Testimonials />
      <CTABand />
    </>
  );
}
