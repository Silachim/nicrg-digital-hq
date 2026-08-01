import type { ClusterFAQ } from "@/types/research-cluster";

export const faq: ClusterFAQ = {
  badge: "Frequently Asked Questions",

  title: "Common Questions",

  description:
    "Answers to common questions about the Community Development Research Cluster.",

  faqs: [
    {
      id: "faq-001",
      question:
        "Who can collaborate with this research cluster?",
      answer:
        "Universities, governments, NGOs, development partners, private organisations, researchers, and community groups are welcome to collaborate.",
      category: "Collaboration",
    },
    {
      id: "faq-002",
      question:
        "Does the cluster support postgraduate students?",
      answer:
        "Yes. The cluster provides research collaboration, supervision, internships, and mentorship opportunities.",
      category: "Students",
    },
    {
      id: "faq-003",
      question:
        "How can organisations request consultancy services?",
      answer:
        "Organisations may contact the Cluster Secretariat to discuss consultancy, policy analysis, programme evaluation, and capacity-building services.",
      category: "General",
    },
    {
      id: "faq-004",
      question:
        "Will funding opportunities be announced here?",
      answer:
        "Yes. Grants, fellowships, scholarships, and collaborative funding calls will be published as they become available.",
      category: "Funding",
    },
  ],
};