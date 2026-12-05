import { PlayCircle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, listMediaItems } from "@/lib/api/public";

export default async function GaleriePage() {
  const mediaItems = await listMediaItems();

  return (
    <div>
      <PageHero
        eyebrow="Ressources"
        title="Galerie multimédia"
        intro="Photos et vidéos des chantiers, équipements et événements du SNIESM."
        trail={[{ label: "Galerie multimédia" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {mediaItems.length > 0 ? (
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
            {mediaItems.map((item) => {
              const inner = (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-border">
                    {item.type === "PHOTO" && item.assetId ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={contentAssetUrl(item.assetId)} alt={item.title} className="h-full w-full object-cover" />
                    ) : null}
                    {item.type === "VIDEO" ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary-900/30">
                        <PlayCircle className="h-12 w-12 text-white" />
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-primary-500">{item.title}</span>
                    {item.category ? <span className="text-[13px] text-ink-800">{item.category}</span> : null}
                  </div>
                </>
              );
              return item.type === "VIDEO" && item.videoUrl ? (
                <a key={item.id} href={item.videoUrl} target="_blank" rel="noreferrer" className="block no-underline">
                  {inner}
                </a>
              ) : (
                <div key={item.id}>{inner}</div>
              );
            })}
          </div>
        ) : (
          <p className="text-ink-700">Aucun média publié pour le moment.</p>
        )}
      </section>
    </div>
  );
}
