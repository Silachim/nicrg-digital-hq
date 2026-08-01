/* =====================================================================
   Enterprise Evaluation Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { evaluationRegistry } from "./evaluationRegistry";
import { evaluationPlanning } from "./evaluationPlanning";
import { evaluationDesigns } from "./evaluationDesigns";
import { evaluationReports } from "./evaluationReports";
import { recommendations } from "./recommendations";
import { managementResponse } from "./managementResponse";
import { followUpTracking } from "./followUpTracking";

/* =====================================================================
   Enterprise Evaluation Domain
===================================================================== */

export const evaluationDomain: T.EvaluationDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "evaluation-domain",

  code: "NICRG-MEAL-EVALUATION-001",

  version: "1.0.0",

  badge: "Evaluation",

  title: "Enterprise Evaluation Domain",

  description:
    "Enterprise evaluation services supporting institutional performance assessment, impact evaluation, organizational learning, benefits realization, recommendation implementation, and continuous improvement across the NICRG ecosystem.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Quarterly",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    evaluationRegistry,

    evaluationPlanning,

    evaluationDesigns,

    evaluationReports,

    recommendations,

    managementResponse,

    followUpTracking,

  },

  /* -----------------------------------------------------------------
     Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    evaluationLifecycleManagement: true,

    evaluationPortfolioManagement: true,

    evaluationScheduling: true,

    evaluationQualityAssurance: true,

    methodologyManagement: true,

    recommendationManagement: true,

    managementResponseManagement: true,

    followUpManagement: true,

    benefitsRealizationManagement: true,

    institutionalImprovementManagement: true,

    knowledgeExtraction: true,

    crossEvaluationSynthesis: true,

    aiEvidenceSynthesis: true,

    executiveEvaluationIntelligence: true,

  },

  /* -----------------------------------------------------------------
     Supported Evaluation Scope
  ----------------------------------------------------------------- */

  supportedScope: [

    "Enterprise",

    "Cluster",

    "Department",

    "Programme",

    "Project",

    "Grant",

    "Research",

    "Policy",

    "Strategy",

    "Partnership",

    "Digital Platform",

    "AI System",

  ],

  /* -----------------------------------------------------------------
     Supported Methodologies
  ----------------------------------------------------------------- */

  methodologies: [

    "Quantitative",

    "Qualitative",

    "Mixed Methods",

    "Theory-Based",

    "Realist",

    "Experimental",

    "Quasi Experimental",

    "Developmental",

    "Rapid Assessment",

    "Meta Evaluation",

  ],

  /* -----------------------------------------------------------------
     Enterprise Capabilities
  ----------------------------------------------------------------- */

  capabilities: [

    "Performance Evaluation",

    "Impact Assessment",

    "Outcome Verification",

    "Benefits Realization",

    "Recommendation Tracking",

    "Management Response",

    "Knowledge Management",

    "Evidence Synthesis",

    "Organizational Learning",

    "Continuous Improvement",

    "Executive Reporting",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Evaluation Reports",

    "Executive Briefs",

    "Impact Assessments",

    "Recommendation Dashboards",

    "Benefits Realization Reports",

    "Portfolio Evaluations",

    "Institutional Learning Reports",

    "Strategic Performance Reviews",

  ],

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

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

    enterpriseStandards: true,

    approvalWorkflow: true,

    auditTrail: true,

    qualityAssurance: true,

    peerReview: true,

    versionControl: true,

    continuousImprovement: true,

  },

};