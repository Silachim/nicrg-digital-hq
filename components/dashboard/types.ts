/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Dashboard Shared Types
 * File: types.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Centralized shared types used across all
 * executive dashboard components throughout
 * the NICRG Design System.
 *
 * Used In:
 * • ExecutiveDashboard
 * • ActivitiesDashboard
 * • GovernanceDashboard
 * • ResearchDashboard
 * • PublicationsDashboard
 * • MembershipDashboard
 * • FinanceDashboard
 * • Institutional Dashboard
 *
 * --------------------------------------------------------
 */

export type DashboardStatus =
  | "Active"
  | "Growing"
  | "Building"
  | "Launching"
  | "Emerging"
  | "Developing"
  | "Expanding"
  | "Implemented"
  | "Excellent"
  | "Strong"
  | "Moderate"
  | "Low"
  | "High"
  | "Critical"
  | "On Track"
  | "At Risk"
  | "Completed"
  | "Planned"
  | "Neutral";

export type DashboardColor =
  | "emerald"
  | "green"
  | "blue"
  | "purple"
  | "amber"
  | "rose";

export type DashboardMetric = {
  value: string | number;

  title: string;

  category: string;

  status: DashboardStatus;

  description?: string;
};

export type DashboardIndicator = {
  title: string;

  value: number;

  status: DashboardStatus;

  color?: DashboardColor;

  description?: string;
};

export type DashboardOutlook = {
  phase: string;

  priority: string;

  milestone: string;

  vision: string;
};

export type DashboardFooterData = {
  lastUpdated: string;

  reportingCycle: string;

  framework: string;

  dataSource?: string;

  version?: string;
};

export type ExecutiveDashboardProps = {
  badge: string;

  title: string;

  description: string;

  metrics: readonly DashboardMetric[];

  indicators: readonly DashboardIndicator[];

  outlook: DashboardOutlook;

  footer: DashboardFooterData;
};