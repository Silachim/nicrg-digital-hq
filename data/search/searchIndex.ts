export type SearchCategory =
  | "Publication"
  | "Research"
  | "Project"
  | "Programme"
  | "Expert"
  | "News"
  | "Event"
  | "Policy Brief"
  | "Book"
  | "Resource";

export interface SearchDocument {
  id: string;
  title: string;
  description: string;
  href: string;
  category: SearchCategory;
  keywords: string[];
}

export const searchIndex: SearchDocument[] = [

  {
    id: "pub-001",
    title: "Publications",
    description:
      "Browse NICRG scholarly publications.",
    href: "/publications",
    category: "Publication",
    keywords: [
      "research",
      "journal",
      "publication",
      "papers",
    ],
  },

  {
    id: "book-001",
    title: "Books",
    description:
      "Books authored and published by NICRG.",
    href: "/publications/books",
    category: "Book",
    keywords: [
      "books",
      "monograph",
    ],
  },

  {
    id: "policy-001",
    title: "Policy Briefs",
    description:
      "Evidence-based policy recommendations.",
    href: "/publications/policy",
    category: "Policy Brief",
    keywords: [
      "policy",
      "brief",
      "government",
    ],
  },

  {
    id: "project-001",
    title: "Research Projects",
    description:
      "Current interdisciplinary projects.",
    href: "/projects",
    category: "Project",
    keywords: [
      "projects",
      "research",
    ],
  },

  {
    id: "programme-001",
    title: "Capacity Building",
    description:
      "Institutional training programmes.",
    href: "/programmes",
    category: "Programme",
    keywords: [
      "training",
      "capacity",
    ],
  },

];