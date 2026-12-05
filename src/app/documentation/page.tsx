import { FileText } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, listDocuments } from "@/lib/api/public";

export default async function DocumentationPage() {
  const documents = await listDocuments();

  return (
    <div>
      <PageHero
        eyebrow="Ressources"
        title="Documentation"
        intro="Rapports, guides et communiqués publiés par le SNIESM."
        trail={[{ label: "Documentation" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {documents.length > 0 ? (
          <div className="flex flex-col gap-3">
            {documents.map((document) => (
              <a
                key={document.id}
                href={contentAssetUrl(document.fileAssetId)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-surface-border p-5 text-ink-500 no-underline transition hover:border-surface-border-dark hover:shadow-md"
              >
                <span className="grid h-12 w-12 flex-none place-items-center rounded-lg bg-primary-50 text-secondary-500">
                  <FileText className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-primary-500">{document.title}</span>
                  <span className="mt-0.5 flex gap-3 text-[13.5px] text-ink-800">
                    {document.category ? <span>{document.category}</span> : null}
                    {document.publishedAt ? <span>{document.publishedAt}</span> : null}
                  </span>
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-ink-700">Aucun document publié pour le moment.</p>
        )}
      </section>
    </div>
  );
}
