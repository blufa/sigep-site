import Link from "next/link";
import { contentAssetUrl } from "@/lib/api/public";
import { Article } from "@/lib/types/content";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/actualites/${article.slug}`} className="flex flex-col gap-3.5 text-ink-500 no-underline">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] bg-surface-border">
        {article.coverAssetId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={contentAssetUrl(article.coverAssetId)} alt={article.title} className="h-full w-full object-cover" />
        ) : null}
      </div>
      <div className="flex items-center gap-3 text-[13.5px]">
        {article.category ? <span className="font-bold text-secondary-500">{article.category}</span> : null}
        {article.publishedAt ? <span className="text-ink-800">{article.publishedAt}</span> : null}
      </div>
      <span className="text-[19px] font-bold leading-snug text-primary-500">{article.title}</span>
    </Link>
  );
}
