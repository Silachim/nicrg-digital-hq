/* =====================================================================
   Enterprise MEAL Operating Platform (EMOP)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../types";

import { planningDomain } from "./planning/planningDomain";
import { monitoringDomain } from "./monitoring/monitoringDomain";
import { evaluationDomain } from "./evaluation/evaluationDomain";
import { accountabilityDomain } from "./accountability/accountabilityDomain";
import { learningDomain } from "./learning/learningDomain";
import { riskQualityAssuranceDomain } from "./riskQualityAssurance/riskQualityAssuranceDomain";
import { evidenceRepositoryDomain } from "./evidenceRepository/evidenceRepositoryDomain";
import { analyticsDomain } from "./analytics/analyticsDomain";

/* =====================================================================
   Enterprise MEAL Domain
===================================================================== */

export const mealDomain: T.MealDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-meal-domain",

  code: "NICRG-MEAL-001",

  version: "1.0.0",

  badge: "Enterprise MEAL",

  title: "Enterprise MEAL Operating Platform",

  description:
    "Unified enterprise platform integrating Planning, Monitoring, Evaluation, Accountability, Learning, Risk, Quality & Assurance, Evidence Management, and Analytics into a single operational ecosystem.",

  status: "Active",

  owner: "Chief MEAL Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Enterprise Domains
  ----------------------------------------------------------------- */

  domains: {

    planning: planningDomain,

    monitoring: monitoringDomain,

    evaluation: evaluationDomain,

    accountability: accountabilityDomain,

    learning: learningDomain,

    riskQualityAssurance: riskQualityAssuranceDomain,

    evidenceRepository: evidenceRepositoryDomain,

    analytics: analyticsDomain,

  },

  /* -----------------------------------------------------------------
     Core Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    enterprisePlanning: true,

    enterpriseMonitoring: true,

    enterpriseEvaluation: true,

    enterpriseAccountability: true,

    enterpriseLearning: true,

    enterpriseRiskManagement: true,

    enterpriseQualityManagement: true,

    enterpriseEvidenceManagement: true,

    enterpriseAnalytics: true,

    executiveDecisionSupport: true,

    organizationalPerformanceManagement: true,

    strategicIntelligence: true,

    enterpriseKnowledgeManagement: true,

  },

  /* -----------------------------------------------------------------
     Cross-Domain Orchestration
  ----------------------------------------------------------------- */

  orchestration: {

    workflowCoordination: true,

    crossDomainDataExchange: true,

    eventDrivenProcessing: true,

    enterpriseNotifications: true,

    enterpriseApprovals: true,

    enterpriseAutomation: true,

    enterpriseSearch: true,

    semanticKnowledgeGraph: true,

    enterpriseAIIntegration: true,

  },

  /* -----------------------------------------------------------------
     External Enterprise Integrations
  ----------------------------------------------------------------- */

  enterpriseIntegrations: {

    executiveDashboard: true,

    executiveIntelligencePanel: true,

    financeDomain: true,

    humanResourcesDomain: true,

    procurementDomain: true,

    grantsManagementDomain: true,

    researchDomain: true,

    communicationsDomain: true,

    crmDomain: true,

    documentManagementDomain: true,

    identityAccessManagement: true,

    enterpriseApiGateway: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    crossDomainInsights: true,

    enterpriseHealthIndex: true,

    strategicPerformanceIndex: true,

    organizationalReadinessIndex: true,

    sustainabilityIndex: true,

    enterpriseRiskForecast: true,

    executiveRecommendations: true,

    continuousLearningEngine: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseFramework: true,

    policyManagement: true,

    complianceManagement: true,

    auditTrail: true,

    roleBasedAccess: true,

    versionControl: true,

    enterpriseArchitectureAlignment: true,

    continuousMonitoring: true,

    continuousImprovement: true,

  },

};