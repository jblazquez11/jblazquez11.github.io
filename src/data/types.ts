export interface Entry {
  title: string;
  place: string;
  dates: string;
  text?: string;
  link?: { label: string; href: string };
}

export interface Project {
  title: string;
  meta: string;
  text: string[];
  link: { label: string; href: string };
  figureAlt: string;
}

/** All the text on the page. en.ts and es.ts must both fill in every field. */
export interface Content {
  lang: 'en' | 'es';
  otherLang: { label: string; lang: 'en' | 'es'; href: string };
  pageTitle: string;
  description: string;
  skipLink: string;
  navLabel: string;
  headline: string;
  location: string;
  portraitAlt: string;
  headings: Record<SectionId, string>;
  about: string[];
  experience: Entry[];
  teaching: Entry[];
  projects: { seppviz: Project; thesis: Project };
  education: Entry[];
  skills: { group: string; items: string }[];
  contact: { text: string; button: string };
}

export const sectionIds = ['about', 'experience', 'teaching', 'projects', 'education', 'skills', 'contact'] as const;
export type SectionId = (typeof sectionIds)[number];
