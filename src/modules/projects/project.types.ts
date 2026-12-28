export type ProjectStatusValue =
  | "IN_PROGRESS"
  | "EXPERIMENTAL"
  | "COMPLETED"
  | "PLANNED";

export type ProjectLinkKindValue =
  | "DEPLOYMENT"
  | "SOURCE"
  | "DOCUMENTATION"
  | "EXTERNAL";

export type ProjectMediaKindValue = "IMAGE" | "VIDEO" | "DIAGRAM";

export type ProjectInput = {
  title: string;
  slug?: string;
  summary: string;
  overview: string;
  currentLimitations?: string;
  category: string;
  role?: string;
  status: ProjectStatusValue;
  featured: boolean;
  sortOrder: number;
  isPublished: boolean;
  technologies: string[];
  sections: { heading: string; bodyMarkdown: string }[];
  links: { label: string; url: string; kind: ProjectLinkKindValue }[];
  media: {
    url: string;
    altText: string;
    caption?: string;
    kind: ProjectMediaKindValue;
  }[];
};

export type AdminProject = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  overview: string;
  currentLimitations: string | null;
  category: string;
  role: string | null;
  status: ProjectStatusValue;
  featured: boolean;
  sortOrder: number;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  technologies: string[];
  sections: {
    id: string;
    heading: string;
    bodyMarkdown: string;
    sortOrder: number;
  }[];
  links: {
    id: string;
    label: string;
    url: string;
    kind: ProjectLinkKindValue;
    sortOrder: number;
  }[];
  media: {
    id: string;
    url: string;
    altText: string;
    caption: string | null;
    kind: ProjectMediaKindValue;
    sortOrder: number;
  }[];
};
