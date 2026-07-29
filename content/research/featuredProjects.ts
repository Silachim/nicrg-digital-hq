/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: featuredProjects.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Highlights NICRG's flagship interdisciplinary
 * research initiatives addressing national
 * development priorities.
 * --------------------------------------------------------
 */

export const featuredProjects = {
  badge: "Featured Research",

  title: "Flagship Interdisciplinary Research Initiatives",

  description:
    "NICRG develops collaborative research projects that address national priorities while generating practical solutions for policymakers, practitioners, industries, and communities.",

  projects: [
    {
      id: "NICRG-001",

      title: "Transforming Foundational Learning in Nigeria",

      category: "Education",

      status: "Concept Development",

      duration: "2026–2028",

      cluster: "Cluster A – Human Capital & Education",

      lead: "NICRG Strategic Research Cluster A",

      summary:
        "A nationwide interdisciplinary initiative examining foundational literacy, numeracy, teacher quality, curriculum implementation, assessment systems, and education policy reforms across Nigeria.",

      impact:
        "Evidence-based recommendations for improving foundational learning outcomes and strengthening education policy.",
    },

    {
      id: "NICRG-002",

      title: "Artificial Intelligence for National Development",

      category: "Technology",

      status: "Planning",

      duration: "2026–2029",

      cluster: "Cluster C – Innovation, Technology & Environment",

      lead: "NICRG Strategic Research Cluster C",

      summary:
        "Investigating responsible AI adoption across education, healthcare, agriculture, governance, environmental management, and public administration.",

      impact:
        "Policy guidance supporting ethical, inclusive, and sustainable artificial intelligence implementation in Nigeria.",
    },

    {
      id: "NICRG-003",

      title: "Community Health and Social Resilience",

      category: "Health",

      status: "Planning",

      duration: "2027–2030",

      cluster: "Cluster B – Health, Security & Social Development",

      lead: "NICRG Strategic Research Cluster B",

      summary:
        "Examining healthcare systems, preventive health, social protection, community resilience, and evidence-informed public health interventions.",

      impact:
        "Strengthened community-based healthcare strategies and improved public health policy development.",
    },

    {
      id: "NICRG-004",

      title: "Youth Entrepreneurship and Economic Transformation",

      category: "Economy",

      status: "Pipeline",

      duration: "2027–2031",

      cluster: "Cluster D – Economy, Enterprise & Governance",

      lead: "NICRG Strategic Research Cluster D",

      summary:
        "Exploring entrepreneurship ecosystems, SME development, agricultural innovation, financial inclusion, and employment generation.",

      impact:
        "Policy recommendations supporting inclusive economic growth, innovation, and youth employment.",
    },

    {
      id: "NICRG-005",

      title: "Building Sustainable Communities Through Local Innovation",

      category: "Community Development",

      status: "Pipeline",

      duration: "2027–2030",

      cluster: "Cluster E – Community Development",

      lead: "NICRG Strategic Research Cluster E",

      summary:
        "Investigating participatory governance, community innovation, civic engagement, and sustainable livelihood initiatives across rural and urban communities.",

      impact:
        "Community-driven development models that strengthen resilience and improve quality of life.",
    },
  ],
} as const;