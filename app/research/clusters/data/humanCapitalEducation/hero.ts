import type { ClusterHero } from "@/types/research-cluster";

export const hero: ClusterHero = {
  badge: "Strategic Research Cluster",

  title: "Human Capital & Education",

  subtitle:
    "Advancing education, learning, skills development, and human capital transformation.",

  description:
    "The Human Capital & Education Research Cluster brings together researchers, educators, policymakers, practitioners, and development partners to strengthen education systems, improve learning outcomes, promote workforce development, and generate evidence that supports sustainable human capital development across Nigeria, Africa, and the Global South.",

  statistics: {
    researchAreas: 10,
    researchThemes: 8,
    projects: 18,
    researchers: 35,
  },

  primaryButton: {
    label: "Explore Research Areas",
    href: "#research-areas",
  },

  secondaryButton: {
    label: "Become a Collaborator",
    href: "/membership",
  },
};