import type { ClusterThemes } from "@/types/research-cluster";

export const themes: ClusterThemes = {
  badge: "Research Themes",

  title: "Priority Research Themes",

  description:
    "The Community Development Research Cluster advances interdisciplinary themes that strengthen resilient, inclusive, participatory, and sustainable communities.",

  themes: [
    {
      id: "theme-001",
      title: "Community Resilience",
      summary:
        "Building adaptive, resilient, and disaster-ready communities.",
      focusAreas: [
        "Disaster Risk Reduction",
        "Climate Adaptation",
        "Community Preparedness",
        "Resilience Planning",
      ],
    },
    {
      id: "theme-002",
      title: "Inclusive Communities",
      summary:
        "Promoting equity, diversity, inclusion, and social cohesion.",
      focusAreas: [
        "Gender Equality",
        "Disability Inclusion",
        "Youth Participation",
        "Social Protection",
      ],
    },
    {
      id: "theme-003",
      title: "Participatory Governance",
      summary:
        "Strengthening democratic participation and local accountability.",
      focusAreas: [
        "Citizen Engagement",
        "Local Governance",
        "Public Accountability",
        "Community Leadership",
      ],
    },
    {
      id: "theme-004",
      title: "Sustainable Development",
      summary:
        "Supporting environmentally sustainable and economically viable communities.",
      focusAreas: [
        "Local Economic Development",
        "Environmental Sustainability",
        "Livelihoods",
        "Community Innovation",
      ],
    },
    {
      id: "theme-005",
      title: "Culture & Identity",
      summary:
        "Protecting cultural heritage while promoting inclusive social development.",
      focusAreas: [
        "Indigenous Knowledge",
        "Cultural Heritage",
        "Creative Economy",
        "Community Identity",
      ],
    },
    {
      id: "theme-006",
      title: "Community Partnerships",
      summary:
        "Strengthening collaboration among communities, governments, academia, and development partners.",
      focusAreas: [
        "Collaborative Research",
        "NGO Partnerships",
        "International Development",
        "Knowledge Exchange",
      ],
    },
  ],
};