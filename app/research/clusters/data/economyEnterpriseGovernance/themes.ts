import type { ClusterThemes } from "@/types/research-cluster";

export const themes: ClusterThemes = {
  badge: "Strategic Research Themes",

  title: "Interdisciplinary Research Themes",

  description:
    "The Economy, Enterprise & Governance Research Cluster integrates complementary disciplines into strategic research themes that strengthen economies, enterprises, governance systems, and sustainable development.",

  themes: [
    {
      id: "economic-policy",

      title: "Economic Transformation & Public Policy",

      summary:
        "Advancing evidence that supports inclusive economic growth, macroeconomic stability, industrial development, public finance, and policy reforms.",

      focusAreas: [
        "Economic Development",
        "Public Policy",
        "Industrial Policy",
        "Public Finance",
        "Trade",
        "Regional Integration",
      ],
    },

    {
      id: "enterprise",

      title: "Enterprise, Innovation & Competitiveness",

      summary:
        "Strengthening entrepreneurship, innovation ecosystems, SMEs, technology adoption, productivity, competitiveness, and digital transformation.",

      focusAreas: [
        "Entrepreneurship",
        "SMEs",
        "Innovation",
        "Digital Economy",
        "Business Strategy",
        "Financial Innovation",
      ],
    },

    {
      id: "governance",

      title: "Governance, Institutions & Sustainable Development",

      summary:
        "Generating research that improves governance, institutional effectiveness, accountability, labour markets, cooperative development, and sustainable economic systems.",

      focusAreas: [
        "Governance",
        "Public Administration",
        "Labour Markets",
        "Institutional Reform",
        "Sustainability",
        "Community Enterprise",
      ],
    },
  ],
};