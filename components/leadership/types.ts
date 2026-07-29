/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * File: types.ts
 * Version: 3.0.0
 *
 * Purpose:
 * Shared type definitions for all Leadership
 * components and content.
 * --------------------------------------------------------
 */

/* ======================================================
   Shared Types
====================================================== */

export type LeadershipLink = {
  label: string;
  href: string;
};

export type LeadershipStatistic = {
  value: string | number;
  label: string;
};

export type LeadershipPrinciple = {
  title: string;
  description: string;
};

/* ======================================================
   Leadership Profiles
====================================================== */

export type LeadershipProfile = {
  id: string;

  name: string;

  position:
    | "President / Coordinator"
    | "Vice Coordinator"
    | "Secretary"
    | "Research Director"
    | "Publications Editor"
    | "Conference Chair"
    | "Communications Officer"
    | "Community Development Officer"
    | "Finance Director"
    | "Chair, Board of Trustees"
    | "Trustee"
    | "Advisory Council Member";

  office: string;

  credentials: string;

  biography: string;

  expertise: string[];

  image?: string;

  email?: string;

  linkedin?: string;

  orcid?: string;

  researchGate?: string;

  profileUrl?: string;

  order: number;
};

/* ======================================================
   Research Clusters
====================================================== */

export type ResearchCluster = {
  id: string;

  name:
    | "Cluster A – Human Capital & Education"
    | "Cluster B – Health, Security & Social Development"
    | "Cluster C – Innovation, Technology & Environment"
    | "Cluster D – Economy, Enterprise & Governance"
    | "Cluster E – Community Development";

  description: string;

  director: LeadershipProfile;
};

/* ======================================================
   Hero
====================================================== */

export type LeadershipHeroProps = {
  badge: string;

  title: string;

  description: string;

  primaryButton: LeadershipLink;

  secondaryButton: LeadershipLink;
};

/* ======================================================
   Philosophy
====================================================== */

export type LeadershipPhilosophyProps = {
  badge: string;

  title: string;

  description: string;

  principles: LeadershipPrinciple[];
};

/* ======================================================
   Executive Team
====================================================== */

export type LeadershipExecutiveTeamProps = {
  badge: string;

  title: string;

  description: string;

  members: LeadershipProfile[];
};

/* ======================================================
   Board of Trustees
====================================================== */

export type LeadershipBoardOfTrusteesProps = {
  badge: string;

  title: string;

  description: string;

  members: LeadershipProfile[];
};

/* ======================================================
   Advisory Council
====================================================== */

export type LeadershipAdvisoryCouncilProps = {
  badge: string;

  title: string;

  description: string;

  members: LeadershipProfile[];
};

/* ======================================================
   Leadership Profile Card
====================================================== */

export type LeadershipProfileCardProps = {
  member: LeadershipProfile;
};

/* ======================================================
   Research Clusters
====================================================== */

export type LeadershipClusterProps = {
  badge: string;

  title: string;

  description: string;

  clusters: ResearchCluster[];
};

/* ======================================================
   Leadership Structure
====================================================== */

export type LeadershipStructureLevel = {
  title: string;

  description: string;

  offices: string[];
};

export type LeadershipStructureProps = {
  badge: string;

  title: string;

  description: string;

  levels: LeadershipStructureLevel[];
};

/* ======================================================
   Leadership Statistics
====================================================== */

export type LeadershipStatisticsProps = {
  badge: string;

  title: string;

  description: string;

  statistics: LeadershipStatistic[];
};

/* ======================================================
   Call To Serve
====================================================== */

export type LeadershipCallToServeProps = {
  badge: string;

  title: string;

  description: string;

  primaryButton: LeadershipLink;

  secondaryButton: LeadershipLink;
};
export type LeadershipExecutiveCommitteeProps = {
  badge: string;

  title: string;

  description: string;

  introduction?: string;

  highlights?: string[];

  members: LeadershipProfile[];
};
export type LeadershipOrganogramProps = {
  badge: string;

  title: string;

  description: string;
};