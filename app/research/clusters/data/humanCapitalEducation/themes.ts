import type { ClusterThemes } from "@/types/research-cluster";

export const themes: ClusterThemes = {
  badge: "Strategic Research Themes",

  title: "Interdisciplinary Research Themes",

  description:
    "The Human Capital & Education Cluster integrates complementary research areas into strategic themes that strengthen education systems, human development, innovation, and evidence-informed policy.",

  themes: [
    {
      id: "learning-innovation",

      title: "Learning, Curriculum & Educational Innovation",

      summary:
        "Advancing innovative approaches to curriculum design, teaching, learning, assessment, and educational transformation across formal and non-formal education systems.",

      focusAreas: [
        "Curriculum Development",
        "Learning Sciences",
        "Instructional Innovation",
        "Educational Assessment",
        "Teaching Effectiveness",
        "STEM & Mathematics Education",
      ],
    },
    {
      id: "teacher-workforce",

      title: "Teacher Development & Education Workforce",

      summary:
        "Strengthening teacher preparation, leadership, professional learning, workforce development, and institutional capacity for quality education delivery.",

      focusAreas: [
        "Teacher Education",
        "Professional Development",
        "Educational Leadership",
        "Workforce Readiness",
        "Higher Education",
        "Lifelong Learning",
      ],
    },
    {
      id: "human-capital",

      title: "Human Capital, Policy & Inclusive Development",

      summary:
        "Generating evidence that informs education policy, human capital investment, equitable learning opportunities, and sustainable socio-economic development.",

      focusAreas: [
        "Education Policy",
        "Human Capital Development",
        "Inclusive Education",
        "Digital Learning",
        "Technical & Vocational Education",
        "Educational Governance",
      ],
    },
  ],
};