import { useState } from "react";
import { company } from "../data/company";

const freightTypes = ["Air Freight", "Sea Freight", "Road Freight", "Rail Freight"];
const incoterms = ["EXW", "FOB", "CIF", "DAP", "DDP"];
const options = ["Fragile", "Express", "Insurance", "Packaging"];

export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/trucks-highway.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-900/70" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        {/* Form card */}
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <h2 className="text-2xl font-extrabold text-navy-800">Request a quote</h2>
          {sent ? (
            <div className="mt-6 rounded-xl bg-brand-500/10 p-6 text-center">
              <p className="font-semibold text-navy-800">Thanks — your request has been noted.</p>
              <p className="mt-1 text-sm text-slate-600">
                This demo form doesn't send yet. Connect it to your email service or CRM to receive quote requests.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-5 grid gap-3 sm:grid-cols-2"
            >
              <Input label="Name" required />
              <Input label="Email" type="email" required />
              <Input label="Phone number" required />
              <Input label="Dimensions (L × W × H)" />
              <Select label="Freight type" opts={freightTypes} />
              <Select label="Incoterms" opts={incoterms} />
              <Input label="Origin location" />
              <Input label="Destination location" />
              <div className="flex flex-wrap gap-4 sm:col-span-2">
                {options.map((o) => (
                  <label key={o} className="flex items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" className="h-4 w-4 accent-red-600" /> {o}
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:col-span-2"
              >
                Request a quote
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </form>
          )}
        </div>

        {/* Right copy */}
        <div className="text-white">
          <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Fast, reliable, and secure.</h3>
          <p className="mt-4 max-w-md text-slate-200">
            Submit your request to receive a tailored quote based on your routes, volume and delivery
            requirements.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-5.2-7-11a7 7 0 0114 0c0 5.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              {company.addressLines.join(", ")}
            </p>
            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.5-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" /></svg>
              </span>
              {company.phone} · {company.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({ label, type = "text", required = false }: { label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-slate-500">{label}{required && "*"}</span>
      <input
        type={type}
        required={required}
        placeholder={label}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
      />
    </label>
  );
}

function Select({ label, opts }: { label: string; opts: string[] }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-slate-500">{label}</span>
      <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20">
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
