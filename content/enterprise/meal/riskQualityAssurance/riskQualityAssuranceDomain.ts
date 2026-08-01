/* =====================================================================
   Enterprise Risk, Quality & Assurance Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { enterpriseRiskRegister } from "./enterpriseRiskRegister";
import { riskAssessment } from "./riskAssessment";
import { riskTreatmentControls } from "./riskTreatmentControls";
import { qualityAssurance } from "./qualityAssurance";
import { complianceManagement } from "./complianceManagement";
import { internalAudit } from "./internalAudit";
import { businessContinuityResilience } from "./businessContinuityResilience";
import { assuranceDashboard } from "./assuranceDashboard";

/* =====================================================================
   Enterprise Risk, Quality & Assurance Domain
===================================================================== */

export const riskQualityAssuranceDomain: T.RiskQualityAssuranceDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "risk-quality-assurance-domain",

  code: "NICRG-RQA-001",

  version: "1.0.0",

  badge: "Risk, Quality & Assurance",

  title: "Enterprise Risk, Quality & Assurance Domain",

  description:
    "Enterprise governance platform providing integrated risk management, quality management, compliance, internal audit, business continuity, resilience, and executive assurance services across the NICRG ecosystem.",

  status: "Active",

  owner: "Chief Risk & Assurance Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    enterpriseRiskRegister,

    riskAssessment,

    riskTreatmentControls,

    qualityAssurance,

    complianceManagement,

    internalAudit,

    businessContinuityResilience,

    assuranceDashboard,

  },

  /* -----------------------------------------------------------------
     Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    enterpriseRiskManagement: true,

    governanceRiskCompliance: true,

    enterpriseQualityManagement: true,

    internalControlManagement: true,

    complianceManagement: true,

    internalAuditManagement: true,

    assuranceManagement: true,

    enterpriseResilienceManagement: true,

    businessContinuityManagement: true,

    crisisManagement: true,

    controlMonitoring: true,

    correctiveActionManagement: true,

    enterpriseGovernanceMonitoring: true,

    organizationalMaturityAssessment: true,

    enterpriseAssuranceIntelligence: true,

    boardReporting: true,

    executiveDecisionSupport: true,

  },

  /* -----------------------------------------------------------------
     Supported Scope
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

    "Operations",

    "Regional Office",

    "Country Office",

  ],

  /* -----------------------------------------------------------------
     Governance Frameworks
  ----------------------------------------------------------------- */

  governanceFrameworks: [

    "ISO 31000",

    "ISO 9001",

    "ISO 22301",

    "COSO ERM",

    "COSO Internal Control",

    "IIA Global Internal Audit Standards",

    "Three Lines Model",

    "Enterprise GRC",

  ],

  /* -----------------------------------------------------------------
     Enterprise Capabilities
  ----------------------------------------------------------------- */

  capabilities: [

    "Enterprise Risk Management",

    "Governance",

    "Internal Controls",

    "Enterprise Quality",

    "Regulatory Compliance",

    "Internal Audit",

    "Business Continuity",

    "Organizational Resilience",

    "Incident Management",

    "Executive Assurance",

    "Board Assurance",

    "Enterprise Governance Intelligence",

    "Continuous Improvement",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Enterprise Risk Report",

    "Enterprise Risk Heat Map",

    "Quality Performance Report",

    "Compliance Status Report",

    "Internal Audit Report",

    "Corrective Action Report",

    "Business Continuity Report",

    "Resilience Assessment",

    "Board Assurance Report",

    "Executive Governance Report",

  ],

  /* -----------------------------------------------------------------
     Cross-Domain Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    evidenceRepository: true,

    analyticsDomain: true,

    strategyDomain: true,

    financeDomain: true,

    humanResourcesDomain: true,

    procurementDomain: true,

    researchDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseGovernanceFramework: true,

    boardOversight: true,

    executiveOversight: true,

    auditCommitteeOversight: true,

    roleBasedAccess: true,

    segregationOfDuties: true,

    auditTrail: true,

    versionControl: true,

    policyManagement: true,

    enterpriseReporting: true,

    continuousMonitoring: true,

    continuousImprovement: true,

  },

};