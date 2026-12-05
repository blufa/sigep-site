import { PageHero } from "@/components/layout/page-hero";
import { listAttributions } from "@/lib/api/public";

const BADGE_COLORS = [
  { bg: "var(--color-primary-50)", fg: "var(--color-secondary-500)" },
  { bg: "#FDF3DE", fg: "#7A5A12" },
  { bg: "#E3F3EA", fg: "#0F6638" },
];

export default async function MissionsPage() {
  const attributions = await listAttributions();

  return (
    <div>
      <PageHero
        eyebrow="Le SNIESM"
        title="Missions et attributions"
        intro="Les domaines de mission couvrent l'ensemble du cycle de vie des infrastructures et équipements scolaires, de la planification à la gestion du patrimoine."
        trail={[{ label: "Le SNIESM" }, { label: "Missions et attributions" }]}
      />

      {attributions.length > 0 ? (
        <nav aria-label="Sommaire des missions" className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 pt-8">
          {attributions.map((attribution) => (
            <a
              key={attribution.id}
              href={`#mission-${attribution.id}`}
              className="rounded-full border border-surface-border-dark px-3.5 py-2 text-[14.5px] font-semibold text-primary-500 no-underline hover:bg-primary-500 hover:text-white"
            >
              {attribution.title}
            </a>
          ))}
        </nav>
      ) : null}

      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10">
        {attributions.map((attribution, index) => {
          const colors = BADGE_COLORS[index % BADGE_COLORS.length];
          return (
            <article
              key={attribution.id}
              id={`mission-${attribution.id}`}
              className="scroll-mt-32 rounded-2xl border border-surface-border bg-white p-[clamp(28px,4vw,44px)]"
            >
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="grid h-[52px] w-[52px] place-items-center rounded-xl font-serif text-[19px] font-bold"
                  style={{ background: colors.bg, color: colors.fg }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] font-bold uppercase tracking-wide text-ink-800">
                  Mission {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-4 font-serif text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight text-primary-500">
                {attribution.title}
              </h2>
              <p className="mt-2.5 text-[17px] leading-relaxed text-ink-600">{attribution.description}</p>
              {attribution.keyPoints.length > 0 ? (
                <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                  {attribution.keyPoints.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[15.5px] leading-snug text-ink-500">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 flex-none rounded-sm bg-accent-green-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
        {attributions.length === 0 ? <p className="text-ink-700">Aucune mission publiée pour le moment.</p> : null}
      </section>
    </div>
  );
}
