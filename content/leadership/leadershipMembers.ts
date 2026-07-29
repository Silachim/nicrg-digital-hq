/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipMembers.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Master data source for all NICRG leadership
 * members. Other leadership content files
 * reference this file instead of duplicating
 * member information.
 * --------------------------------------------------------
 */

import type { LeadershipProfile } from "@/components/leadership/types";

export const leadershipMembers: LeadershipProfile[] = [
  {
    id: "president",
    name: "Vacant",
    position: "President / Coordinator",
    office: "Executive Leadership",
    credentials: "",
    biography:
      "Provides strategic leadership, institutional direction, and represents NICRG nationally and internationally.",
    expertise: [],
    order: 1,
  },

  {
    id: "vice-coordinator",
    name: "Vacant",
    position: "Vice Coordinator",
    office: "Executive Leadership",
    credentials: "",
    biography:
      "Supports the President and oversees implementation of institutional programmes and strategic initiatives.",
    expertise: [],
    order: 2,
  },

  {
    id: "secretary",
    name: "Vacant",
    position: "Secretary",
    office: "Administration",
    credentials: "",
    biography:
      "Coordinates governance records, institutional documentation, official correspondence, and meetings.",
    expertise: [],
    order: 3,
  },

  {
    id: "cluster-a",
    name: "Vacant",
    position: "Research Director",
    office: "Cluster A • Human Capital & Education",
    credentials: "",
    biography:
      "Provides leadership for research relating to education, curriculum, workforce development, and human capital.",
    expertise: [],
    order: 4,
  },

  {
    id: "cluster-b",
    name: "Vacant",
    position: "Research Director",
    office: "Cluster B • Health, Security & Social Development",
    credentials: "",
    biography:
      "Coordinates interdisciplinary research addressing health systems, security, and social development.",
    expertise: [],
    order: 5,
  },

  {
    id: "cluster-c",
    name: "Vacant",
    position: "Research Director",
    office: "Cluster C • Innovation, Technology & Environment",
    credentials: "",
    biography:
      "Leads research on innovation, AI, digital transformation, and environmental sustainability.",
    expertise: [],
    order: 6,
  },

  {
    id: "cluster-d",
    name: "Vacant",
    position: "Research Director",
    office: "Cluster D • Economy, Enterprise & Governance",
    credentials: "",
    biography:
      "Coordinates research on governance, entrepreneurship, policy, and economic development.",
    expertise: [],
    order: 7,
  },

  {
    id: "cluster-e",
    name: "Vacant",
    position: "Research Director",
    office: "Cluster E • Community Development",
    credentials: "",
    biography:
      "Leads research promoting inclusive community development and sustainable livelihoods.",
    expertise: [],
    order: 8,
  },

  {
    id: "publications",
    name: "Vacant",
    position: "Publications Editor",
    office: "Publications",
    credentials: "",
    biography:
      "Oversees NICRG journals, books, reports, and scholarly publishing.",
    expertise: [],
    order: 9,
  },

  {
    id: "conference",
    name: "Vacant",
    position: "Conference Chair",
    office: "Programmes",
    credentials: "",
    biography:
      "Coordinates conferences, seminars, workshops, and academic events.",
    expertise: [],
    order: 10,
  },

  {
    id: "communications",
    name: "Vacant",
    position: "Communications Officer",
    office: "Communications",
    credentials: "",
    biography:
      "Leads institutional communications, branding, media, and stakeholder engagement.",
    expertise: [],
    order: 11,
  },

  {
    id: "community",
    name: "Vacant",
    position: "Community Development Officer",
    office: "Community Engagement",
    credentials: "",
    biography:
      "Coordinates outreach, volunteer engagement, partnerships, and community initiatives.",
    expertise: [],
    order: 12,
  },

  {
    id: "finance",
    name: "Vacant",
    position: "Finance Director",
    office: "Finance",
    credentials: "",
    biography:
      "Provides financial leadership, budgeting oversight, accountability, and compliance.",
    expertise: [],
    order: 13,
  },
];