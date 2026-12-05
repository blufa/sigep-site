import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, getProject } from "@/lib/api/public";
import { PROJECT_STATUS_LABELS } from "@/lib/types/content";

export default async function ProjetDetailPage({ params }: PageProps<"/projets/[id]">) {
  const { id } = await params;
  const project = await getProject(Number(id)).catch(() => null);
  if (!project) notFound();

  const infos = [
    { label: "Région", value: project.region },
    { label: "Localisation", value: project.location },
    { label: "Financement", value: project.funding },
    { label: "Entreprise", value: project.contractor },
    { label: "Bénéficiaires", value: project.beneficiaries },
  ].filter((info) => info.value);

  return (
    <div>
      <PageHero
        eyebrow={project.category ?? "Projets et réalisations"}
        title={project.title}
        intro={`Statut : ${PROJECT_STATUS_LABELS[project.status]}`}
        trail={[{ label: "Projets et réalisations", href: "/projets" }, { label: project.title }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {project.description ? (
          <div className="max-w-[760px]">
            <h2 className="m-0 font-serif text-[28px] font-semibold text-primary-500">Description</h2>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-relaxed text-ink-600">{project.description}</p>
          </div>
        ) : null}

        {project.beforePhotoAssetId || project.afterPhotoAssetId ? (
          <div className="mt-12">
            <h2 className="m-0 font-serif text-[28px] font-semibold text-primary-500">Avant / après</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-border">
                  {project.beforePhotoAssetId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={contentAssetUrl(project.beforePhotoAssetId)} alt="Avant" className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <p className="mt-2 text-center text-sm font-semibold text-ink-800">Avant</p>
              </div>
              <div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-border">
                  {project.afterPhotoAssetId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={contentAssetUrl(project.afterPhotoAssetId)} alt="Après" className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <p className="mt-2 text-center text-sm font-semibold text-ink-800">Après</p>
              </div>
            </div>
          </div>
        ) : null}

        {infos.length > 0 ? (
          <div className="mt-12">
            <h2 className="m-0 font-serif text-[28px] font-semibold text-primary-500">Informations complémentaires</h2>
            <dl className="mt-5 grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              {infos.map((info) => (
                <div key={info.label} className="rounded-xl border border-surface-border p-5">
                  <dt className="text-[13px] font-bold uppercase tracking-wide text-ink-800">{info.label}</dt>
                  <dd className="m-0 mt-1.5 text-[17px] font-semibold text-primary-500">{info.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </section>
    </div>
  );
}
