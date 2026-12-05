import { PageHero } from "@/components/layout/page-hero";
import { ArticleCard } from "@/components/content/article-card";
import { listArticles } from "@/lib/api/public";

export default async function ActualitesPage() {
  const articles = await listArticles();

  return (
    <div>
      <PageHero
        eyebrow="Ressources"
        title="Actualités et événements"
        intro="Les dernières actualités, missions de terrain et événements du SNIESM."
        trail={[{ label: "Actualités" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {articles.length > 0 ? (
          <div className="grid gap-7" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-ink-700">Aucun article publié pour le moment.</p>
        )}
      </section>
    </div>
  );
}
