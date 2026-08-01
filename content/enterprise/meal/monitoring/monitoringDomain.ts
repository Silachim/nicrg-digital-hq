/* =====================================================================
   Monitoring Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { indicatorRegistry } from "./indicatorRegistry";
import { baselinesAndTargets } from "./baselinesAndTargets";
import { milestones } from "./milestones";
import { dataCollection } from "./dataCollection";
import { activityMonitoring } from "./fieldMonitoring";
import { progressTracking } from "./progressTracking";
import { complianceMonitoring } from "./complianceMonitoring";

/* =====================================================================
   Enterprise Monitoring Domain
===================================================================== */

export const monitoringDomain: T.MonitoringDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "monitoring-domain",

  code: "NICRG-MEAL-MONITORING-001",

  version: "1.0.0",

  badge: "Monitoring",

  title: "Enterprise Monitoring Domain",

  description:
    "The Enterprise Monitoring Domain coordinates institutional performance monitoring, implementation tracking, compliance assurance, data collection, milestone management, and operational oversight across all enterprise levels.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Monthly",

  /* -----------------------------------------------------------------
     Domain Components
  ----------------------------------------------------------------- */

  components: {

    indicatorRegistry,

    baselinesAndTargets,

    milestones,

    dataCollection,

    activityMonitoring,

    progressTracking,

    complianceMonitoring,

  },

  /* -----------------------------------------------------------------
     Enterprise Dependencies
  ----------------------------------------------------------------- */

  dependencies: [

    "Planning & Results Framework",

    "Evaluation",

    "Accountability",

    "Learning",

    "Risk & Quality",

    "Evidence Repository",

    "Enterprise Analytics",

    "Executive Dashboard",

  ],

  /* -----------------------------------------------------------------
     Supported Organizational Levels
  ----------------------------------------------------------------- */

  supportedLevels: [

    "Enterprise",

    "Cluster",

    "Department",

    "Programme",

    "Project",

    "Grant",

  ],

  /* -----------------------------------------------------------------
     Monitoring Capabilities
  ----------------------------------------------------------------- */

  monitoringCapabilities: [

    "Indicator Monitoring",

    "Target Tracking",

    "Baseline Management",

    "Milestone Tracking",

    "Implementation Monitoring",

    "Activity Monitoring",

    "Progress Monitoring",

    "Compliance Monitoring",

    "Evidence Collection",

    "Executive Monitoring",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Executive Dashboards",

    "Portfolio Reports",

    "Programme Reports",

    "Project Reports",

    "Grant Reports",

    "Compliance Reports",

    "Strategic Performance Reports",

    "Monitoring Summaries",

  ],

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityDomain: true,

    evidenceRepository: true,

    analyticsDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    roleBasedAccess: true,

    automatedAggregation: true,

    auditTrail: true,

    approvalWorkflow: true,

    qualityAssurance: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};