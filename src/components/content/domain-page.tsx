import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { getSitePage } from "@/lib/api/public";
import { PageKey } from "@/lib/types/content";

interface DomainPageProps {
  title: string;
  intro: string;
  pageKey: PageKey;
  trailLabel: string;
}

export async function DomainPage({ title, intro, pageKey, trailLabel }: DomainPageProps) {
  const page = await getSitePage(pageKey);

  return (
    <div>
      <PageHero eyebrow="Nos domaines" title={title} intro={intro} trail={[{ label: "Nos domaines" }, { label: trailLabel }]} />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {page?.body ? (
          <p className="max-w-[760px] whitespace-pre-line text-[17.5px] leading-relaxed text-ink-600">{page.body}</p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-primary-500 p-7 text-white">
          <p className="m-0 max-w-[640px] text-lg leading-relaxed">
            Découvrez les projets et réalisations du SNIESM dans ce domaine.
          </p>
          <Link href="/projets" className="rounded-md bg-accent-yellow-500 px-6 py-3.5 font-bold text-primary-500 no-underline hover:bg-accent-yellow-500/90">
            Voir les projets
          </Link>
        </div>
      </section>
    </div>
  );
}
