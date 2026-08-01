import type { ClusterHero } from "@/types/research-cluster";

export const hero: ClusterHero = {
  badge: "Strategic Research Cluster",

  title: "Community Development",

  subtitle:
    "Advancing inclusive, resilient, and sustainable communities through interdisciplinary research, social innovation, local participation, and evidence-based development.",

  description:
    "The Community Development Research Cluster brings together researchers, practitioners, governments, civil society organisations, development partners, community leaders, and international institutions to generate evidence that strengthens local governance, community resilience, social inclusion, rural and urban development, cultural sustainability, and citizen participation across Nigeria, Africa, and the Global South.",

  statistics: {
    researchAreas: 10,
    researchThemes: 8,
    projects: 18,
    researchers: 32,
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