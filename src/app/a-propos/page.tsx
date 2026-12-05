import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, getSitePage, listTeamMembers } from "@/lib/api/public";

const GOALS = [
  "Améliorer l'accès à des infrastructures scolaires de qualité",
  "Équiper durablement les établissements d'enseignement",
  "Instaurer une culture de la maintenance préventive",
  "Renforcer le suivi, le contrôle et la transparence des travaux",
];

const VALUES = [
  { title: "Intégrité", desc: "Gestion rigoureuse et transparente des ressources publiques.", color: "var(--color-secondary-500)" },
  { title: "Qualité", desc: "Exigence technique sur chaque ouvrage et équipement.", color: "var(--color-accent-yellow-500)" },
  { title: "Durabilité", desc: "Des choix pensés pour le long terme.", color: "var(--color-accent-green-500)" },
  { title: "Équité", desc: "Une attention portée à toutes les régions.", color: "var(--color-secondary-500)" },
  { title: "Redevabilité", desc: "Rendre compte aux citoyens et aux partenaires.", color: "var(--color-accent-yellow-500)" },
];

export default async function AProposPage() {
  const [historique, visionMission, teamMembers] = await Promise.all([
    getSitePage("A_PROPOS_HISTORIQUE"),
    getSitePage("A_PROPOS_VISION_MISSION"),
    listTeamMembers(),
  ]);
  const director = teamMembers.find((m) => m.quote);

  return (
    <div>
      <PageHero
        eyebrow="Le SNIESM"
        title="À propos du SNIESM"
        intro="Le Service National des Infrastructures, Équipements Scolaires et Maintenance conduit la politique de l'État en matière de bâtiments et d'équipements scolaires."
        trail={[{ label: "Le SNIESM" }, { label: "À propos" }]}
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-[clamp(56px,7vw,96px)]" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))" }}>
        <div>
          <h2 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-semibold text-primary-500">Présentation générale</h2>
          <p className="mt-4 text-[17.5px] leading-relaxed text-ink-600">
            Le SNIESM est une direction technique relevant du Ministère de l&apos;Éducation Nationale, de l&apos;Enseignement
            Technique, de la Formation Professionnelle et de l&apos;Alphabétisation. Il intervient sur la planification, la
            construction, la réhabilitation, l&apos;équipement et la maintenance des établissements scolaires publics.
          </p>
          {historique?.body ? (
            <>
              <h3 className="mt-9 text-xl text-primary-500">Historique et contexte de création</h3>
              <p className="mt-3 whitespace-pre-line text-[17px] leading-relaxed text-ink-600">{historique.body}</p>
            </>
          ) : null}
        </div>
      </section>

      {visionMission?.body ? (
        <section className="bg-primary-500 text-white">
          <div className="mx-auto max-w-7xl px-6 py-[clamp(56px,7vw,96px)]">
            <span className="text-[13px] font-bold uppercase tracking-wide text-accent-yellow-500">Vision et mission</span>
            <p className="mt-3.5 max-w-[800px] whitespace-pre-line text-[17.5px] leading-relaxed text-primary-100">
              {visionMission.body}
            </p>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-6 py-[clamp(56px,7vw,96px)]">
        <h2 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-semibold text-primary-500">Objectifs stratégiques</h2>
        <ol className="mt-8 grid list-none gap-5 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" }}>
          {GOALS.map((goal, index) => (
            <li key={goal} className="flex gap-4 rounded-xl border border-surface-border p-6">
              <span className="font-serif text-[28px] font-bold leading-none text-accent-yellow-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[16.5px] leading-relaxed text-ink-500">{goal}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface-50">
        <div className="mx-auto max-w-7xl px-6 py-[clamp(56px,7vw,96px)]">
          <h2 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-semibold text-primary-500">Valeurs institutionnelles</h2>
          <div className="mt-8 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
            {VALUES.map((value) => (
              <div key={value.title} className="rounded-xl bg-white p-6" style={{ borderTop: `4px solid ${value.color}` }}>
                <h3 className="m-0 text-lg text-primary-500">{value.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-ink-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {director ? (
        <section className="bg-surface-50">
          <div className="mx-auto flex max-w-[1000px] flex-wrap items-center gap-8 px-6 py-[clamp(56px,7vw,96px)]">
            {director.photoAssetId ? (
              <div className="relative aspect-square w-[180px] flex-none overflow-hidden rounded-full border-4 border-accent-yellow-500 bg-surface-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={contentAssetUrl(director.photoAssetId)} alt={director.name} className="h-full w-full object-cover" />
              </div>
            ) : null}
            <div className="min-w-[260px] flex-1">
              <h2 className="m-0 text-[13px] font-bold uppercase tracking-wide text-accent-green-500">Message du Directeur</h2>
              <p className="mt-3.5 font-serif text-[clamp(19px,2vw,23px)] leading-relaxed text-primary-500">« {director.quote} »</p>
              <p className="mt-4 font-bold">
                {director.name} {director.role ? <span className="font-normal text-ink-800">— {director.role}</span> : null}
              </p>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
