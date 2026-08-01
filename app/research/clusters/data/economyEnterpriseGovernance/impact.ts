import type { ClusterImpact } from "@/types/research-cluster";

export const impact: ClusterImpact = {
  badge: "Research Impact",

  title: "Creating Sustainable Economic & Institutional Impact",

  description:
    "The Economy, Enterprise & Governance Research Cluster generates evidence that strengthens economies, promotes enterprise development, improves governance systems, and supports sustainable development.",

  impactAreas: [
    {
      id: "impact-001",

      title: "Economic Policy Reform",

      description:
        "Providing evidence that strengthens national economic planning, industrial policy, fiscal sustainability, and evidence-informed public policymaking.",

      beneficiaries: [
        "Governments",
        "Economic Agencies",
        "Policy Makers",
        "Development Partners",
      ],

      icon: "policy",
    },

    {
      id: "impact-002",

      title: "Enterprise & SME Development",

      description:
        "Supporting entrepreneurship, business competitiveness, startup ecosystems, innovation, and enterprise resilience.",

      beneficiaries: [
        "Entrepreneurs",
        "SMEs",
        "Investors",
        "Business Associations",
      ],

      icon: "innovation",
    },

    {
      id: "impact-003",

      title: "Governance & Institutional Strengthening",

      description:
        "Improving governance systems, institutional effectiveness, transparency, accountability, and public administration.",

      beneficiaries: [
        "Public Institutions",
        "Government Agencies",
        "Civil Society",
        "Citizens",
      ],

      icon: "institution",
    },

    {
      id: "impact-004",

      title: "Financial Inclusion & Digital Economy",

      description:
        "Advancing digital finance, financial inclusion, fintech innovation, digital public services, and inclusive economic participation.",

      beneficiaries: [
        "Financial Institutions",
        "Technology Firms",
        "Communities",
        "Businesses",
      ],

      icon: "capacity",
    },

    {
      id: "impact-005",

      title: "Global Knowledge Contribution",

      description:
        "Producing internationally relevant research that contributes to global scholarship on economics, governance, enterprise, innovation, and sustainable development.",

      beneficiaries: [
        "Universities",
        "International Organisations",
        "Researchers",
        "Development Agencies",
      ],

      icon: "global",
    },
  ],

  sdgs: [
    "SDG 1 • No Poverty",
    "SDG 8 • Decent Work & Economic Growth",
    "SDG 9 • Industry, Innovation & Infrastructure",
    "SDG 10 • Reduced Inequalities",
    "SDG 16 • Peace, Justice & Strong Institutions",
    "SDG 17 • Partnerships for the Goals",
  ],

  longTermVision:
    "To establish the Economy, Enterprise & Governance Research Cluster as Africa's leading interdisciplinary research platform for advancing inclusive economic growth, entrepreneurial innovation, effective governance, institutional transformation, and sustainable development through collaborative research and evidence-informed policy.",
};