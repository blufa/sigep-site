import Link from "next/link";
import { contentAssetUrl } from "@/lib/api/public";
import { PROJECT_STATUS_LABELS, Project, ProjectStatus } from "@/lib/types/content";

export const STATUS_STYLES: Record<ProjectStatus, string> = {
  ACHEVE: "bg-accent-green-500/15 text-accent-green-500",
  EN_COURS: "bg-accent-yellow-500/20 text-ink-600",
  PROGRAMME: "bg-primary-50 text-primary-500",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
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
  );
}
