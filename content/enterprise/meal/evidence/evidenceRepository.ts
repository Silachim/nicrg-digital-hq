/* =====================================================================
   Enterprise Evidence Management System (EEMS)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evidence Repository
===================================================================== */

export const evidenceRepository: T.EvidenceRepository = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evidence-repository",

  code: "NICRG-EEMS-001",

  version: "1.0.0",

  badge: "Evidence Repository",

  title: "Enterprise Evidence Management System",

  description:
    "Enterprise platform for collecting, validating, cataloguing, securing, governing, and linking organizational evidence across all enterprise domains.",

  status: "Active",

  owner: "Enterprise Evidence Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Evidence Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "EV-001",

      code: "EVIDENCE-001",

      title: "Sample Evidence",

      description:
        "Illustrative enterprise evidence record.",

      evidenceType: "Document",

      category: "Monitoring",

      sourceDomain: "Monitoring",

      organizationalLevel: "Enterprise",

      programmeId: "",

      projectId: "",

      indicatorId: "",

      evaluationId: "",

      auditId: "",

      uploadedBy: "",

      uploadDate: "",

      collectionDate: "",

      verificationStatus: "Pending",

      validationScore: 0,

      qualityScore: 0,

      confidentiality: "Internal",

      storageLocation: "",

      fileName: "",

      fileFormat: "",

      fileSize: 0,

      checksum: "",

      version: "1.0",

      parentEvidence: "",

      linkedEvidence: [],

      metadata: {},

      tags: [],

      aiSummary: "",

      aiKeywords: [],

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Evidence Types
  ----------------------------------------------------------------- */

  evidenceTypes: [

    "Document",

    "Photo",

    "Video",

    "Audio",

    "Spreadsheet",

    "Presentation",

    "Dataset",

    "Survey",

    "Interview",

    "Observation",

    "GIS",

    "Satellite",

    "Sensor",

    "Email",

    "Certificate",

    "Contract",

    "Policy",

    "Report",

  ],

  /* -----------------------------------------------------------------
     Verification Status
  ----------------------------------------------------------------- */

  verificationStatuses: [

    "Pending",

    "Verified",

    "Rejected",

    "Under Review",

  ],

  /* -----------------------------------------------------------------
     Confidentiality
  ----------------------------------------------------------------- */

  confidentialityLevels: [

    "Public",

    "Internal",

    "Restricted",

    "Confidential",

    "Highly Confidential",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    evidenceCatalog: true,

    metadataManagement: true,

    versionControl: true,

    chainOfCustody: true,

    immutableAuditHistory: true,

    duplicateDetection: true,

    semanticSearch: true,

    enterpriseTagging: true,

    geospatialSupport: true,

    offlineSynchronization: true,

    digitalSignatures: true,

    archivalManagement: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    opticalCharacterRecognition: true,

    transcription: true,

    autoTagging: true,

    duplicateDetection: true,

    semanticClassification: true,

    automaticSummarization: true,

    evidenceQualityAssessment: true,

    recommendationEngine: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    evidenceCoverage: true,

    evidenceQuality: true,

    verificationPerformance: true,

    evidenceReuse: true,

    storageUtilization: true,

    metadataCompleteness: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    researchDomain: true,

    analyticsDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseRetentionPolicy: true,

    legalHoldManagement: true,

    chainOfCustodyManagement: true,

    encryption: true,

    roleBasedAccess: true,

    auditTrail: true,

    dataIntegrityValidation: true,

    enterpriseCompliance: true,

    continuousMonitoring: true,

  },

};