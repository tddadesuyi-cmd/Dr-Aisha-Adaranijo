export type PublicationType = "Journal Article" | "Book Chapter" | "Conference Paper";

export interface Author {
  name: string;
  /** Optional, e.g. ORCID or affiliation. Leave empty until verified. */
  note?: string;
}

export interface Publication {
  id: string;
  title: string;
  type: PublicationType;
  /** Journal, book, or outlet name. Empty string if not applicable. */
  publication: string;
  year: number;
  /** 1–12, used for chronological sorting within a year. */
  month: number;
  authors: Author[];
  summary: string;
  /** Verified URL to the publication. Leave empty to show "Link Available Soon". */
  url: string;
  /** Show this publication on the homepage Featured Research section. */
  featured: boolean;
  /** Whether the full text is openly available (Open Access). */
  fullTextAvailable: boolean;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  slug: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Empty string means "not configured yet" — the icon is hidden. */
}
