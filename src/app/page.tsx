import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  contentAssetUrl,
  getSitePage,
  listArticles,
  listAttributions,
  listKeyFigures,
  listPartners,
  listProjects,
  listTeamMembers,
} from "@/lib/api/public";
import { PROJECT_STATUS_LABELS, ProjectStatus } from "@/lib/types/content";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  ACHEVE: "bg-accent-green-500/15 text-accent-green-500",
  EN_COURS: "bg-accent-yellow-500/20 text-ink-600",
  PROGRAMME: "bg-primary-50 text-primary-500",
};

const DOMAINS = [
  { label: "Infrastructures scolaires", href: "/infrastructures" },
  { label: "Équipements scolaires", href: "/equipements" },
  { label: "Maintenance", href: "/maintenance" },
];

export default async function HomePage() {
  const [quiSommesNous, keyFigures, attributions, projects, articles, partners, teamMembers] = await Promise.all([
    getSitePage("ACCUEIL_QUI_SOMMES_NOUS"),
    listKeyFigures(),
    listAttributions(),
    listProjects(),
    listArticles(),
    listPartners(),
    listTeamMembers(),
  ]);

  const director = teamMembers.find((m) => m.quote);
  const previewProjects = projects.slice(0, 3);
  const previewArticles = articles.slice(0, 3);

  return (
    <div>
      <section className="relative bg-primary-500 text-white">
        <div className="relative mx-auto max-w-7xl px-6 py-[clamp(72px,10vw,140px)]">
          <div className="flex items-center gap-2.5">
            <span className="h-[3px] w-8 bg-accent-yellow-500" />
            <span className="text-[13px] font-bold uppercase tracking-wide text-accent-yellow-500">Service public national</span>
          </div>
          <h1 className="mt-5 max-w-[820px] font-serif text-[clamp(34px,5.4vw,64px)] font-semibold leading-[1.08]">
            Construire, équiper et entretenir les infrastructures scolaires pour une école de qualité
          </h1>
          <p className="mt-6 max-w-[620px] text-[clamp(17px,1.7vw,20px)] leading-relaxed text-primary-100">
            Le SNIESM planifie, réalise et suit les travaux d&apos;infrastructures et d&apos;équipements des établissements
            scolaires de la République de Guinée, et veille à leur entretien durable.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/missions" className="rounded-md bg-accent-yellow-500 px-6 py-3.5 font-bold text-primary-500 no-underline hover:bg-accent-yellow-500/90">
              Découvrir nos missions
            </Link>
            <Link href="/projets" className="rounded-md border-[1.5px] border-white/70 px-6 py-3.5 font-semibold text-white no-underline hover:bg-white/10">
              Nos réalisations
            </Link>
          </div>
        </div>
      </section>

      {quiSommesNous?.body ? (
        <section className="mx-auto max-w-7xl px-6 py-[clamp(64px,8vw,112px)]">
          <div className="flex items-center gap-2.5">
            <span className="h-[3px] w-7 bg-accent-yellow-500" />
            <span className="text-[13px] font-bold uppercase tracking-wide text-accent-green-500">Qui sommes-nous ?</span>
          </div>
          <h2 className="mt-3.5 max-w-[700px] font-serif text-[clamp(28px,3.4vw,42px)] font-semibold leading-tight text-primary-500">
            Un service national au cœur du système éducatif guinéen
          </h2>
          <p className="mt-5 max-w-[760px] whitespace-pre-line text-[17.5px] leading-relaxed text-ink-600">{quiSommesNous.body}</p>
          <Link href="/a-propos" className="mt-7 inline-flex items-center gap-2 py-3 font-bold text-secondary-500 no-underline hover:underline">
            En savoir plus <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      ) : null}

      {keyFigures.length > 0 ? (
        <section className="bg-primary-500 text-white">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <h2 className="m-0 font-serif text-[28px] font-semibold">Chiffres clés</h2>
            <div className="mt-8 grid gap-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              {keyFigures.map((figure) => (
                <div key={figure.id} className="border-l-2 border-primary-400 px-6 py-5">
                  <div className="font-serif text-[clamp(38px,4vw,52px)] font-semibold leading-none">{figure.value}</div>
                  <div className="mt-2.5 text-[15.5px] leading-snug text-primary-100">{figure.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {attributions.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 py-[clamp(64px,8vw,112px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-7 bg-accent-yellow-500" />
                <span className="text-[13px] font-bold uppercase tracking-wide text-accent-green-500">Nos missions</span>
              </div>
              <h2 className="mt-3.5 font-serif text-[clamp(28px,3.4vw,42px)] font-semibold leading-tight text-primary-500">
                Missions au service de l&apos;école
              </h2>
            </div>
            <Link href="/missions" className="py-2.5 font-bold text-secondary-500 no-underline hover:underline">
              Toutes les missions →
            </Link>
          </div>
          <div className="mt-10 grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))" }}>
            {attributions.map((attribution, index) => (
              <Link
                key={attribution.id}
                href="/missions"
                className="flex flex-col gap-3.5 rounded-xl border border-surface-border bg-white p-6 text-ink-500 no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-secondary-500 hover:shadow-md"
              >
                <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-primary-50 font-serif text-lg font-bold text-secondary-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-bold leading-snug text-primary-500">{attribution.title}</span>
                <span className="text-[15px] leading-relaxed text-ink-700">{attribution.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="bg-surface-50">
        <div className="mx-auto max-w-7xl px-6 py-[clamp(64px,8vw,104px)]">
          <h2 className="m-0 font-serif text-[clamp(28px,3.4vw,42px)] font-semibold text-primary-500">
            Nos domaines d&apos;intervention
          </h2>
          <p className="mt-3 max-w-[640px] text-[17.5px] leading-relaxed text-ink-600">
            Du primaire à la formation professionnelle, le SNIESM intervient sur tous les ordres d&apos;enseignement.
          </p>
          <div className="mt-9 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))" }}>
            {DOMAINS.map((domain) => (
              <Link
                key={domain.href}
                href={domain.href}
                className="flex items-center justify-between gap-2 rounded-xl border border-surface-border bg-white p-5 text-primary-500 no-underline transition hover:border-surface-border-dark hover:shadow-md"
              >
                <span className="text-[16.5px] font-bold leading-snug">{domain.label}</span>
                <ArrowRight className="h-4 w-4 text-accent-green-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {previewProjects.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 py-[clamp(64px,8vw,112px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[3px] w-7 bg-accent-yellow-500" />
                <span className="text-[13px] font-bold uppercase tracking-wide text-accent-green-500">Projets et réalisations</span>
              </div>
              <h2 className="mt-3.5 font-serif text-[clamp(28px,3.4vw,42px)] font-semibold text-primary-500">Sur le terrain</h2>
            </div>
          </div>
          <div className="mt-9 grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {previewProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projets/${project.id}`}
                className="flex flex-col overflow-hidden rounded-xl border border-surface-border text-ink-500 no-underline transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] bg-surface-border">
                  {project.afterPhotoAssetId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={contentAssetUrl(project.afterPhotoAssetId)} alt={project.title} className="h-full w-full object-cover" />
                  ) : null}
                  <span className={`absolute left-3 top-3 rounded px-2.5 py-1 text-[12.5px] font-bold ${STATUS_STYLES[project.status]}`}>
                    {PROJECT_STATUS_LABELS[project.status]}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5 p-5">
                  {project.category ? (
                    <span className="text-[13px] font-bold uppercase tracking-wide text-accent-green-500">{project.category}</span>
                  ) : null}
                  <span className="text-[19px] font-bold leading-snug text-primary-500">{project.title}</span>
                  {project.location ? <span className="text-[14.5px] text-ink-800">Localisation : {project.location}</span> : null}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-9 flex justify-center">
            <Link href="/projets" className="rounded-md bg-primary-500 px-6 py-3.5 font-semibold text-white no-underline hover:bg-secondary-500">
              Voir toutes les réalisations
            </Link>
          </div>
        </section>
      ) : null}

      {director ? (
        <section className="bg-surface-50">
          <div
            className="mx-auto grid max-w-[1100px] items-center gap-12 px-6 py-[clamp(64px,8vw,104px)]"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" }}
          >
            {director.photoAssetId ? (
              <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-xl border-b-[5px] border-accent-yellow-500 bg-surface-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={contentAssetUrl(director.photoAssetId)} alt={director.name} className="h-full w-full object-cover" />
              </div>
            ) : null}
            <div className="min-w-0" style={{ gridColumn: "span 2" }}>
              <h2 className="m-0 text-[13px] font-bold uppercase tracking-wide text-accent-green-500">Message du Directeur national</h2>
              <blockquote className="mt-4 font-serif text-[clamp(21px,2.3vw,27px)] leading-relaxed text-primary-500">
                « {director.quote} »
              </blockquote>
              <div className="mt-5 border-t border-surface-border-dark pt-4">
                <div className="text-[17px] font-bold text-ink-500">{director.name}</div>
                {director.role ? <div className="mt-0.5 text-[15px] text-ink-800">{director.role}</div> : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {previewArticles.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 py-[clamp(64px,8vw,112px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="m-0 font-serif text-[clamp(28px,3.4vw,42px)] font-semibold text-primary-500">Actualités et événements</h2>
            <Link href="/actualites" className="py-2.5 font-bold text-secondary-500 no-underline hover:underline">
              Toutes les actualités →
            </Link>
          </div>
          <div className="mt-9 grid gap-7" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {previewArticles.map((article) => (
              <Link key={article.id} href={`/actualites/${article.slug}`} className="flex flex-col gap-3.5 text-ink-500 no-underline">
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
            ))}
          </div>
        </section>
      ) : null}

      {partners.length > 0 ? (
        <section className="border-t border-surface-border">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <h2 className="m-0 text-center text-[13px] font-bold uppercase tracking-wide text-ink-800">Partenaires institutionnels</h2>
            <div className="mt-7 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
              {partners.map((partner) => (
                <div key={partner.id} className="flex h-[88px] flex-col items-center justify-center gap-1 rounded-[10px] border border-dashed border-surface-border-dark p-2.5 text-center">
                  {partner.logoAssetId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={contentAssetUrl(partner.logoAssetId)} alt={partner.name} className="h-10 object-contain" />
                  ) : (
                    <span className="text-[14.5px] font-semibold text-ink-600">{partner.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="px-6 pb-[clamp(64px,8vw,104px)]">
        <div className="mx-auto flex max-w-[1232px] flex-wrap items-center justify-between gap-7 rounded-2xl bg-accent-green-500 p-[clamp(40px,6vw,72px)] text-white">
          <h2 className="m-0 max-w-[680px] font-serif text-[clamp(26px,3.2vw,40px)] font-semibold leading-tight">
            Ensemble, construisons des infrastructures scolaires durables
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-md bg-white px-6 py-3.5 font-bold text-primary-500 no-underline hover:bg-accent-yellow-500">
              Nous contacter
            </Link>
            <Link href="/documentation" className="rounded-md border-[1.5px] border-white px-5 py-3.5 font-semibold text-white no-underline hover:bg-white/15">
              Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
