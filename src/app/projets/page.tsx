import { PageHero } from "@/components/layout/page-hero";
import { ProjectCard } from "@/components/content/project-card";
import { listProjects } from "@/lib/api/public";

export default async function ProjetsPage() {
  const projects = await listProjects();

  return (
    <div>
      <PageHero
        eyebrow="Le SNIESM"
        title="Projets et réalisations"
        intro="Les chantiers de construction, réhabilitation et équipement suivis par le SNIESM sur l'ensemble du territoire."
        trail={[{ label: "Projets et réalisations" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
        {projects.length > 0 ? (
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-ink-700">Aucun projet publié pour le moment.</p>
        )}
      </section>
    </div>
  );
}
