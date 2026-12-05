export interface Organization {
  ministryName: string | null;
  serviceName: string | null;
  hasLogo: boolean;
}

export interface KeyFigure {
  id: number;
  label: string;
  value: string;
  sortOrder: number;
}

export interface Attribution {
  id: number;
  title: string;
  description: string;
  keyPoints: string[];
  sortOrder: number;
}

export type PageKey =
  | "ACCUEIL_HERO"
  | "ACCUEIL_QUI_SOMMES_NOUS"
  | "ACCUEIL_MESSAGE_DIRECTEUR"
  | "A_PROPOS_HISTORIQUE"
  | "VISION"
  | "ENGAGEMENT"
  | "A_PROPOS_MESSAGE_DIRECTEUR"
  | "INFRASTRUCTURES_INTRO"
  | "EQUIPEMENTS_INTRO"
  | "MAINTENANCE_INTRO"
  | "CONTACT_INFOS";

export interface SitePage {
  pageKey: PageKey;
  title: string | null;
  body: string;
  imageAssetId: number | null;
}

export interface OrgUnit {
  id: number;
  name: string;
  type: string | null;
  attributions: string | null;
  parentId: number | null;
  sortOrder: number;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string | null;
  photoAssetId: number | null;
  quote: string | null;
  sortOrder: number;
}

export interface Partner {
  id: number;
  name: string;
  logoAssetId: number | null;
  sortOrder: number;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string | null;
  excerpt: string | null;
  body: string | null;
  coverAssetId: number | null;
  publishedAt: string | null;
  published: boolean;
}

export type ProjectStatus = "PROGRAMME" | "EN_COURS" | "ACHEVE";

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  PROGRAMME: "Programmé",
  EN_COURS: "En cours",
  ACHEVE: "Achevé",
};

export interface Project {
  id: number;
  title: string;
  category: string | null;
  region: string | null;
  status: ProjectStatus;
  description: string | null;
  beforePhotoAssetId: number | null;
  afterPhotoAssetId: number | null;
  funding: string | null;
  contractor: string | null;
  beneficiaries: string | null;
  location: string | null;
  sortOrder: number;
}

export interface SiteDocument {
  id: number;
  title: string;
  category: string | null;
  fileAssetId: number;
  publishedAt: string | null;
}

export type MediaType = "PHOTO" | "VIDEO";

export interface MediaItem {
  id: number;
  title: string;
  category: string | null;
  type: MediaType;
  assetId: number | null;
  videoUrl: string | null;
  sortOrder: number;
}
