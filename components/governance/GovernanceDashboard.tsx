/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceDashboard
 * Version: 2.1.0
 *
 * Purpose:
 * Executive governance dashboard showing
 * governance maturity, institutional health,
 * compliance, and strategic priorities.
 *
 * Used In:
 * • Governance Page
 * • Executive Portal
 * • Annual Reports
 * • Strategic Governance
 *
 * --------------------------------------------------------
 */

import ExecutiveDashboard from "@/components/dashboard/ExecutiveDashboard";

import type {
  ExecutiveDashboardProps,
} from "@/components/dashboard/types";

export default function GovernanceDashboard(
  props: ExecutiveDashboardProps
) {
  return <ExecutiveDashboard {...props} />;
}