import { Link, useParams } from "react-router-dom";
import { articles } from "../data/news";
import CTABand from "../components/CTABand";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-36 text-center">
        <h1 className="text-3xl font-extrabold text-navy-800">Article not found</h1>
        <p className="mt-3 text-slate-600">The article you're looking for doesn't exist.</p>
        <Link to="/news" className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white">
          Back to news
        </Link>
      </section>
    );
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article className="pt-28">
        <div className="mx-auto max-w-3xl px-4">
          <Link to="/news" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
            Back to news
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs">
            <span className="rounded-full bg-brand-500/10 px-3 py-1 font-semibold text-brand-600">{article.category}</span>
            <span className="text-slate-400">{formatDate(article.date)}</span>
            <span className="text-slate-400">· {article.author}</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-800 sm:text-4xl">{article.title}</h1>
        </div>

        <div className="mx-auto mt-8 max-w-4xl px-4">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-12">
          <p className="text-lg font-medium text-slate-700">{article.excerpt}</p>
          <div className="mt-6 space-y-5 text-slate-600 leading-relaxed">
            {article.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-800">More news</h2>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  to={`/news/${a.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-40 overflow-hidden">
                    <img src={a.image} alt={a.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{a.category}</p>
                    <h3 className="mt-2 font-bold text-navy-800 transition group-hover:text-brand-600">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
    </>
  );
}
