import type { ClusterNews } from "@/types/research-cluster";

export const news: ClusterNews = {
  badge: "Cluster News",

  title: "News, Events & Announcements",

  description:
    "Stay informed about community development initiatives, research activities, conferences, funding opportunities, and strategic partnerships.",

  news: [
    {
      id: "news-001",
      title:
        "Launch of the Community Development Research Cluster",
      summary:
        "NICRG officially launches the Community Development Research Cluster to advance evidence-based solutions for inclusive and sustainable communities.",
      category: "Announcement",
      date: "Coming Soon",
      featured: true,
    },
    {
      id: "news-002",
      title:
        "National Community Development Conference",
      summary:
        "Researchers, governments, NGOs, and community leaders will discuss sustainable community transformation and local governance.",
      category: "Conference",
      date: "Coming Soon",
    },
    {
      id: "news-003",
      title:
        "Community Engagement Workshop",
      summary:
        "Capacity-building programme focusing on participatory research and stakeholder engagement.",
      category: "Workshop",
      date: "Coming Soon",
    },
    {
      id: "news-004",
      title:
        "Community Research Grant Call",
      summary:
        "Researchers are invited to submit proposals addressing community resilience, inclusion, and local development.",
      category: "Funding Call",
      date: "Coming Soon",
    },
    {
      id: "news-005",
      title:
        "Publication of Community Development Policy Brief",
      summary:
        "NICRG releases a policy brief supporting evidence-informed community development planning.",
      category: "Publication",
      date: "Coming Soon",
    },
  ],
};