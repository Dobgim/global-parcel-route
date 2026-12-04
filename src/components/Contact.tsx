import { useState } from "react";
import { company } from "../data/company";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend yet: this just shows a confirmation. Connect to your email
    // service or CRM (e.g. Formspree, your API) before going live.
    setSent(true);
  };

  return (
    <section id="contact" className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Get in touch</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
            Request a quote or ask a question
          </h2>
          <p className="mt-4 text-slate-600">
            Tell us what you need to ship and our team will get back to you with options and pricing.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <div>
              <p className="font-semibold text-navy-800">Email</p>
              <a href={`mailto:${company.email}`} className="text-brand-600 hover:underline">
                {company.email}
              </a>
            </div>
            <div>
              <p className="font-semibold text-navy-800">Phone</p>
              <p className="text-slate-600">{company.phone}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-800">Address</p>
              {company.addressLines.map((line) => (
                <p key={line} className="text-slate-600">{line}</p>
              ))}
            </div>
            <div>
              <p className="font-semibold text-navy-800">Hours</p>
              <p className="text-slate-600">{company.hours}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-800">Thanks for reaching out!</h3>
              <p className="mt-2 text-sm text-slate-600">
                This demo form doesn't send yet — connect it to your email service to receive messages.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <Field label="Subject" name="subject" />
              <div>
                <label className="mb-1 block text-sm font-medium text-navy-800">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  placeholder="What would you like to ship?"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-navy-800">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      />
    </div>
  );
}
