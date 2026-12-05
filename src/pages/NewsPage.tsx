import PageHeader from "../components/PageHeader";
import ArticleCard from "../components/ArticleCard";
import { articles } from "../data/news";

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News & insights"
        title="Updates from the world of Global Parcel Route"
        subtitle="Company news, shipping tips and insights to help you move your goods with confidence."
        image="/images/trucks-highway.jpg"
      />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
