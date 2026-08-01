/* =====================================================================
   Planning & Results Framework Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { theoryOfChange } from "./theoryOfChange";
import { logicalFramework } from "./logicalFramework";
import { resultsFramework } from "./resultsFramework";
import { strategicObjectives } from "./strategicObjectives";
import { performanceIndicators } from "./performanceIndicators";

/* =====================================================================
   Planning & Results Framework Domain
===================================================================== */

export const planningDomain: T.PlanningDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "planning-domain",

  code: "NICRG-MEAL-PLN-001",

  version: "1.0.0",

  badge: "Planning",

  title: "Planning & Results Framework",

  description:
    "The Planning & Results Framework provides the strategic foundation for institutional planning, performance management, monitoring, evaluation, accountability, learning, and executive reporting across the NICRG enterprise platform.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Framework Components
  ----------------------------------------------------------------- */

  components: {

    theoryOfChange,

    logicalFramework,

    resultsFramework,

    strategicObjectives,

    performanceIndicators,

  },

  /* -----------------------------------------------------------------
     Enterprise Dependencies
  ----------------------------------------------------------------- */

  dependencies: [

    "Monitoring",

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
     Supported Planning Processes
  ----------------------------------------------------------------- */

  planningProcesses: [

    "Strategic Planning",

    "Operational Planning",

    "Programme Planning",

    "Project Planning",

    "Grant Planning",

    "Annual Work Planning",

    "Performance Planning",

  ],

  /* -----------------------------------------------------------------
     External Alignment
  ----------------------------------------------------------------- */

  alignment: {

    sustainableDevelopmentGoals: true,

    donorFrameworks: true,

    accreditationRequirements: true,

    institutionalStrategicPlan: true,

    annualOperatingPlans: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskDomain: true,

    evidenceDomain: true,

    analyticsDomain: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    versionControl: true,

    auditTrail: true,

    approvalWorkflow: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};