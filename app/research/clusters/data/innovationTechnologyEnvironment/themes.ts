import type { ClusterThemes } from "@/types/research-cluster";

export const themes: ClusterThemes = {
  badge: "Strategic Research Themes",

  title: "Interdisciplinary Research Themes",

  description:
    "The cluster integrates complementary research areas into strategic themes that strengthen innovation, technology development, environmental sustainability, and evidence-informed policy.",

  themes: [
    {
      id: "digital-innovation",

      title: "Digital Innovation & Emerging Technologies",

      summary:
        "Advancing artificial intelligence, data science, digital transformation, cybersecurity, and emerging technologies that drive inclusive economic and societal transformation.",

      focusAreas: [
        "Artificial Intelligence",
        "Machine Learning",
        "Cybersecurity",
        "Digital Transformation",
        "Smart Systems",
        "Data Science",
      ],
    },

    {
      id: "environment",

      title: "Climate, Environment & Sustainable Technologies",

      summary:
        "Developing interdisciplinary solutions for climate resilience, renewable energy, environmental sustainability, natural resource management, and green innovation.",

      focusAreas: [
        "Climate Change",
        "Renewable Energy",
        "Environmental Sustainability",
        "Water Resources",
        "Green Technologies",
        "Circular Economy",
      ],
    },

    {
      id: "innovation-ecosystem",

      title: "Innovation Ecosystems & Technology Commercialization",

      summary:
        "Strengthening innovation systems through entrepreneurship, technology policy, industrial collaboration, research commercialization, and knowledge transfer.",

      focusAreas: [
        "Innovation Policy",
        "Technology Transfer",
        "Entrepreneurship",
        "Industrial Innovation",
        "Startup Ecosystems",
        "Commercialization",
      ],
    },
  ],
};