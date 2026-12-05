import { Link } from "react-router-dom";
import Logo from "./Logo";
import { company } from "../data/company";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-slate-300">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 md:flex-row">
          <div>
            <h3 className="text-lg font-bold text-white">Stay in the loop</h3>
            <p className="text-sm text-slate-400">Shipping tips and company updates, straight to your inbox.</p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md gap-2"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              aria-label="Email address"
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-400 focus:border-brand-500"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm text-slate-400">{company.tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-brand-500">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-500">Services</Link></li>
            <li><Link to="/about" className="hover:text-brand-500">About</Link></li>
            <li><Link to="/news" className="hover:text-brand-500">News</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Support</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/track" className="hover:text-brand-500">Track a Parcel</Link></li>
            <li><Link to="/contact" className="hover:text-brand-500">Contact</Link></li>
            <li><a href={`mailto:${company.email}`} className="hover:text-brand-500">{company.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Reach us</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>{company.phone}</li>
            {company.addressLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>{company.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>Worldwide parcel &amp; freight delivery.</p>
        </div>
      </div>
    </footer>
  );
}
