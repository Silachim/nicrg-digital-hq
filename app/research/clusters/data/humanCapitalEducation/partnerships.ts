import type { ClusterPartnerships } from "@/types/research-cluster";

export const partnerships: ClusterPartnerships = {
  badge: "Strategic Partnerships",

  title: "Research Partnerships",

  description:
    "The Cluster collaborates with universities, governments, development agencies, schools, NGOs, and international organisations to strengthen education systems and human capital development.",

  partners: [
    {
      id: "partner-001",

      name: "Universities",

      category: "University",

      description:
        "Collaborative research, postgraduate supervision, publications, and grant development.",

      collaborationAreas: [
        "Joint Research",
        "Research Exchange",
        "Student Supervision",
        "Publications",
      ],
    },

    {
      id: "partner-002",

      name: "Federal & State Ministries of Education",

      category: "Government",

      description:
        "Evidence-informed policy development, monitoring, evaluation, and educational reform.",

      collaborationAreas: [
        "Policy",
        "Curriculum",
        "Assessment",
      ],
    },

    {
      id: "partner-003",

      name: "UNICEF & Development Partners",

      category: "Development Partner",

      description:
        "Supporting research on foundational learning, equity, teacher development, and education systems strengthening.",

      collaborationAreas: [
        "Foundational Learning",
        "Teacher Development",
        "Inclusive Education",
      ],
    },

    {
      id: "partner-004",

      name: "Schools & NGOs",

      category: "NGO",

      description:
        "Piloting innovative educational interventions and community engagement programmes.",

      collaborationAreas: [
        "Pilot Projects",
        "Community Engagement",
        "Capacity Building",
      ],
    },
  ],
};