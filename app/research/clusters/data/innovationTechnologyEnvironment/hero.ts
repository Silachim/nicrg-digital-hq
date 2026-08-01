import type { ClusterHero } from "@/types/research-cluster";

export const hero: ClusterHero = {
  badge: "Strategic Research Cluster",

  title: "Innovation, Technology & Environment",

  subtitle:
    "Driving innovation, technological advancement, digital transformation, and environmental sustainability for national and global development.",

  description:
    "The Innovation, Technology & Environment Research Cluster brings together researchers, innovators, entrepreneurs, policymakers, engineers, environmental scientists, industry leaders, and development partners to generate interdisciplinary solutions that accelerate technological innovation, strengthen digital economies, advance environmental sustainability, and promote resilient societies across Nigeria, Africa, and the Global South.",

  statistics: {
    researchAreas: 10,
    researchThemes: 8,
    projects: 20,
    researchers: 40,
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