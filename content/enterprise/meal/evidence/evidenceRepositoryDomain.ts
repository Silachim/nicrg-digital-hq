/* =====================================================================
   Enterprise Evidence Repository Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { evidenceRepository } from "./evidenceRepository";
import { evidenceVerification } from "./evidenceVerification";
import { evidenceQualityManagement } from "./evidenceQualityManagement";
import { digitalAssetManagement } from "./digitalAssetManagement";
import { evidenceIntelligenceDashboard } from "./evidenceIntelligenceDashboard";

/* =====================================================================
   Enterprise Evidence Repository Domain
===================================================================== */

export const evidenceRepositoryDomain: T.EvidenceRepositoryDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evidence-repository-domain",

  code: "NICRG-EVIDENCE-001",

  version: "1.0.0",

  badge: "Evidence Repository",

  title: "Enterprise Evidence Repository Domain",

  description:
    "Enterprise platform for governing, validating, managing, securing, discovering, and leveraging trusted organizational evidence and digital assets across the NICRG ecosystem.",

  status: "Active",

  owner: "Chief Evidence Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    evidenceRepository,

    evidenceVerification,

    evidenceQualityManagement,

    digitalAssetManagement,

    evidenceIntelligenceDashboard,

  },

  /* -----------------------------------------------------------------
     Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    enterpriseEvidenceManagement: true,

    evidenceGovernance: true,

    evidenceVerification: true,

    evidenceValidation: true,

    evidenceQualityManagement: true,

    enterpriseDigitalAssetManagement: true,

    enterpriseSearch: true,

    metadataManagement: true,

    taxonomyManagement: true,

    chainOfCustodyManagement: true,

    recordsRetention: true,

    recordsArchival: true,

    evidenceLifecycleManagement: true,

    enterpriseKnowledgeAssets: true,

    executiveEvidenceIntelligence: true,

    boardEvidenceReporting: true,

  },

  /* -----------------------------------------------------------------
     Supported Scope
  ----------------------------------------------------------------- */

  supportedScope: [

    "Enterprise",

    "Division",

    "Department",

    "Programme",

    "Project",

    "Grant",

    "Research",

    "Policy",

    "Monitoring",

    "Evaluation",

    "Audit",

    "Country Office",

    "Regional Office",

  ],

  /* -----------------------------------------------------------------
     Enterprise Capabilities
  ----------------------------------------------------------------- */

  capabilities: [

    "Evidence Repository",

    "Evidence Verification",

    "Evidence Validation",

    "Evidence Quality",

    "Digital Asset Management",

    "Enterprise Content Management",

    "Metadata Management",

    "Taxonomy Management",

    "Semantic Discovery",

    "Knowledge Assets",

    "Chain of Custody",

    "Records Management",

    "Evidence Intelligence",

    "Executive Reporting",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Enterprise Evidence Report",

    "Evidence Readiness Report",

    "Evidence Quality Report",

    "Verification Report",

    "Digital Asset Report",

    "Repository Utilization Report",

    "Evidence Gap Report",

    "Evidence Governance Report",

    "Board Evidence Summary",

    "Executive Evidence Intelligence Report",

  ],

  /* -----------------------------------------------------------------
     Enterprise Integrations
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    analyticsDomain: true,

    researchDomain: true,

    communicationsDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseEvidenceFramework: true,

    enterpriseRecordsPolicy: true,

    retentionManagement: true,

    legalHoldManagement: true,

    roleBasedAccess: true,

    auditTrail: true,

    versionControl: true,

    encryption: true,

    enterpriseCompliance: true,

    boardOversight: true,

    continuousMonitoring: true,

    continuousImprovement: true,

  },

};