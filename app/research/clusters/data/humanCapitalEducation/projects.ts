import type { ClusterProjects } from "@/types/research-cluster";

export const projects: ClusterProjects = {
  badge: "Research Projects",

  title: "Current & Emerging Projects",

  description:
    "The Human Capital & Education Cluster coordinates interdisciplinary projects that improve education quality, lifelong learning, and workforce readiness.",

  projects: [
    {
      id: "project-001",

      title: "Foundational Learning Improvement Initiative",

      summary:
        "Developing scalable interventions that strengthen literacy, numeracy, and foundational competencies among school-age learners.",

      status: "Growing",

      timeline: "2026–2028",

      thematicArea: "Foundational Learning",

      partners: [
        "Universities",
        "Schools",
        "Government",
      ],
    },

    {
      id: "project-002",

      title: "Teacher Professional Learning Network",

      summary:
        "Supporting continuous teacher development through collaborative professional learning communities and digital platforms.",

      status: "Active",

      timeline: "2025–2027",

      thematicArea: "Teacher Education",

      partners: [
        "Teacher Education Institutions",
        "NGOs",
      ],
    },

    {
      id: "project-003",

      title: "Human Capital Policy Observatory",

      summary:
        "Generating evidence for policymakers on education, skills development, labour markets, and lifelong learning.",

      status: "Planned",

      timeline: "2027",

      thematicArea: "Policy Research",

      partners: [
        "Government",
        "Development Partners",
      ],
    },
  ],
};