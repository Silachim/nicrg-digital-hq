import type { ReactNode } from "react";

import type {
  DashboardMetric,
  DashboardIndicator,
  DashboardOutlook,
  DashboardFooterData,
} from "@/components/dashboard/types";

/* --------------------------------------------------------
 * Governance Hero
 * ------------------------------------------------------ */

/* --------------------------------------------------------
 * Hero
 * ------------------------------------------------------ */

export type GovernanceHeroProps = {
  badge: string;

  title: string;

  description: string;

  primaryButton: {
    label: string;
    href: string;
  };

  secondaryButton: {
    label: string;
    href: string;
  };
};

/* --------------------------------------------------------
 * Mission
 * ------------------------------------------------------ */

export type Principle = {
  title: string;
  description: string;
};

export type GovernanceMissionProps = {
  badge: string;
  title: string;
  description: string;
  principles: readonly Principle[];
};

/* --------------------------------------------------------
 * Structure
 * ------------------------------------------------------ */

/* --------------------------------------------------------
 * Structure
 * ------------------------------------------------------ */

/* --------------------------------------------------------
 * Structure
 * ------------------------------------------------------ */

export type GovernanceStructureItem = {
  title: string;
  description: string;
  reportsTo?: string;
  members?: number;
  icon?: ReactNode;
  href?: string;
};

export type GovernanceStructureProps = {
  badge: string;
  title: string;
  description: string;
  structures: readonly GovernanceStructureItem[];
};

/* --------------------------------------------------------
 * Leadership
 * ------------------------------------------------------ */

export type LeadershipStatus =
  | "Executive"
  | "Administration"
  | "Research"
  | "Partnerships"
  | "Finance"
  | "Advisory"
  | "Board"
  | "Council";

export type Leader = {
  name: string;
  title: string;
  department?: string;
  biography: string;
  status: LeadershipStatus;
  image?: ReactNode;
  href?: string;
  buttonLabel?: string;
};

export type GovernanceLeadershipProps = {
  badge: string;
  title: string;
  description: string;
  leaders: readonly Leader[];
};

/* --------------------------------------------------------
 * Governing Council
 * ------------------------------------------------------ */

export type CouncilStatus =
  | "Chair"
  | "Vice Chair"
  | "Executive"
  | "Member"
  | "Advisor";

export type CouncilMember = {
  name: string;
  position: string;
  department?: string;
  biography: string;
  status?: CouncilStatus;
  image?: ReactNode;
  href?: string;
  buttonLabel?: string;
};

export type GovernanceCouncilProps = {
  badge: string;
  title: string;
  description: string;
  members: readonly CouncilMember[];
};

/* --------------------------------------------------------
 * Committees
 * ------------------------------------------------------ */

export type CommitteeStatus =
  | "Active"
  | "Planned"
  | "Completed"
  | "Building"
  | "Inactive";

export type CommitteeIcon =
  | "governance"
  | "research"
  | "ethics"
  | "finance"
  | "partnerships"
  | "international";

export type Committee = {
  committee: string;
  mandate: string;
  chair?: string;
  members?: number;
  status?: CommitteeStatus;
  href?: string;
  icon?: CommitteeIcon;
};
export type GovernanceCommitteeProps = {
  badge: string;
  title: string;
  description: string;
  committees: readonly Committee[];
};

/* --------------------------------------------------------
 * Governance Framework
 * ------------------------------------------------------ */

export type FrameworkPolicy = {
  title: string;
  category: string;
  description: string;
  version: string;
  effectiveDate?: string;
  href?: string;
};

export type GovernanceFrameworkProps = {
  badge: string;
  title: string;
  description: string;
  policies: readonly FrameworkPolicy[];
};

/* --------------------------------------------------------
 * Dashboard
 * ------------------------------------------------------ */

export type GovernanceDashboardProps = {
  badge: string;
  title: string;
  description: string;
  metrics: readonly DashboardMetric[];
  indicators: readonly DashboardIndicator[];
  outlook: DashboardOutlook;
  footer: DashboardFooterData;
};

/* --------------------------------------------------------
 * Timeline
 * ------------------------------------------------------ */

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  status: string;
};

export type GovernanceTimelineProps = {
  badge: string;
  title: string;
  description: string;
  items: readonly TimelineItem[];
};
export type GovernancePhilosophyProps = {
  badge: string;
  title: string;
  description: string;
  statements: readonly {
    title: string;
    description: string;
  }[];
};
export type GovernancePoliciesProps = {
  badge: string;
  title: string;
  description: string;
  policies: readonly FrameworkPolicy[];
};