import { Link } from "react-router-dom";
import { articles } from "../data/news";
import ArticleCard from "./ArticleCard";
import Reveal from "./Reveal";

export default function NewsPreview() {
  const latest = articles.slice(0, 3);
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">News &amp; insights</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">
              Latest from Global Parcel Route
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:gap-2.5"
          >
            View all news
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 110}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
