import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, getArticleBySlug } from "@/lib/api/public";

export default async function ArticleDetailPage({ params }: PageProps<"/actualites/[slug]">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug).catch(() => null);
  if (!article) notFound();

  return (
    <div>
      <PageHero
        eyebrow={article.category ?? "Actualités"}
        title={article.title}
        intro={article.excerpt ?? ""}
        trail={[{ label: "Actualités", href: "/actualites" }, { label: article.title }]}
      />

      <article className="mx-auto max-w-[800px] px-6 py-[clamp(48px,6vw,80px)]">
        {article.coverAssetId ? (
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl bg-surface-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={contentAssetUrl(article.coverAssetId)} alt={article.title} className="h-full w-full object-cover" />
          </div>
        ) : null}
        {article.publishedAt ? <p className="text-sm text-ink-800">Publié le {article.publishedAt}</p> : null}
        {article.body ? (
          <p className="mt-4 whitespace-pre-line text-[17.5px] leading-relaxed text-ink-600">{article.body}</p>
        ) : null}
      </article>
    </div>
  );
}
