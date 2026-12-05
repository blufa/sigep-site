import {
  Article,
  Attribution,
  KeyFigure,
  MediaItem,
  OrgUnit,
  Organization,
  PageKey,
  Partner,
  Project,
  SiteDocument,
  SitePage,
  TeamMember,
} from "@/lib/types/content";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8085"}/api`;

// Revalidation courte plutôt que "no-store" : ce site est public et le contenu change rarement
// (édité depuis l'admin sigep-ui), un cache de quelques minutes évite de solliciter l'API à
// chaque requête sans pour autant servir un contenu trop périmé après une modification.
const REVALIDATE_SECONDS = 60;

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`Échec de la requête ${path} (${res.status})`);
  return res.json() as Promise<T>;
}

export function getOrganization(): Promise<Organization> {
  return getJson<Organization>("/public/organization");
}

export function organizationLogoUrl(): string {
  return `${BASE_URL}/public/organization/logo`;
}

export function contentAssetUrl(assetId: number): string {
  return `${BASE_URL}/public/content/assets/${assetId}`;
}

export function listKeyFigures(): Promise<KeyFigure[]> {
  return getJson<KeyFigure[]>("/public/content/key-figures");
}

export function listAttributions(): Promise<Attribution[]> {
  return getJson<Attribution[]>("/public/content/attributions");
}

export async function getSitePage(pageKey: PageKey): Promise<SitePage | null> {
  const res = await fetch(`${BASE_URL}/public/content/pages/${pageKey}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête pages/${pageKey} (${res.status})`);
  return res.json() as Promise<SitePage>;
}

export function listOrgUnits(): Promise<OrgUnit[]> {
  return getJson<OrgUnit[]>("/public/content/org-units");
}

export function listTeamMembers(): Promise<TeamMember[]> {
  return getJson<TeamMember[]>("/public/content/team-members");
}

export function listPartners(): Promise<Partner[]> {
  return getJson<Partner[]>("/public/content/partners");
}

export function listArticles(): Promise<Article[]> {
  return getJson<Article[]>("/public/content/articles");
}

export function getArticleBySlug(slug: string): Promise<Article> {
  return getJson<Article>(`/public/content/articles/${slug}`);
}

export function listProjects(): Promise<Project[]> {
  return getJson<Project[]>("/public/content/projects");
}

export function getProject(id: number): Promise<Project> {
  return getJson<Project>(`/public/content/projects/${id}`);
}

export function listDocuments(): Promise<SiteDocument[]> {
  return getJson<SiteDocument[]>("/public/content/documents");
}

export function listMediaItems(): Promise<MediaItem[]> {
  return getJson<MediaItem[]>("/public/content/media-items");
}

export async function submitContact(input: { name: string; email?: string; phone?: string; subject?: string; message: string }): Promise<void> {
  const res = await fetch(`${BASE_URL}/public/content/contact-submissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Échec de l'envoi du message");
}
