import type { ClusterHero } from "@/types/research-cluster";

export const hero: ClusterHero = {
  badge: "Strategic Research Cluster",

  title: "Economy, Enterprise & Governance",

  subtitle:
    "Driving inclusive economic transformation, entrepreneurship, public policy, governance, innovation, and sustainable development through interdisciplinary research.",

  description:
    "The Economy, Enterprise & Governance Research Cluster brings together economists, business scholars, public policy experts, governance specialists, entrepreneurs, financial institutions, governments, development organisations, and industry leaders to generate evidence that strengthens economic growth, enterprise development, institutional effectiveness, and sustainable governance across Nigeria, Africa, and the Global South.",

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