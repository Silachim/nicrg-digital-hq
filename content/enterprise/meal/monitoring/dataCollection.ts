/* =====================================================================
   Enterprise Data Collection Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Data Collection Framework
===================================================================== */

export const dataCollection: T.DataCollection = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-data-collection",

  code: "NICRG-MEAL-DC-001",

  version: "1.0.0",

  badge: "Data Collection",

  title: "Enterprise Data Collection Framework",

  description:
    "Enterprise framework governing the planning, collection, validation, management, integration, and quality assurance of monitoring and evaluation data across the NICRG platform.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Supported Collection Methods
  ----------------------------------------------------------------- */

  collectionMethods: [

    "Survey",

    "Questionnaire",

    "Interview",

    "Key Informant Interview",

    "Focus Group Discussion",

    "Observation",

    "Classroom Observation",

    "Field Observation",

    "Administrative Records",

    "Financial Records",

    "Research Instrument",

    "Document Review",

    "Attendance Register",

    "Assessment",

    "Digital Form",

    "Mobile Data Collection",

    "Offline Mobile Collection",

    "API Integration",

    "System Integration",

    "External Dataset",

    "IoT Sensor",

  ],

  /* -----------------------------------------------------------------
     Collection Instruments
  ----------------------------------------------------------------- */

  instruments: [

    {

      id: "DC-001",

      code: "SURVEY-001",

      title: "Sample Institutional Survey",

      description:
        "Illustrative data collection instrument.",

      linkedIndicators: [

        "PI-001",

      ],

      organizationalLevel: "Enterprise",

      collectionMethod: "Survey",

      frequency: "Quarterly",

      targetPopulation: "",

      samplingMethod: "",

      expectedSampleSize: 0,

      responsibleOffice:

        "Enterprise MEAL Office",

      responsibleOfficer: "",

      digitalCollection: true,

      offlineSupported: true,

      gpsEnabled: false,

      photoEvidenceRequired: false,

      signatureRequired: false,

      ethicsApprovalRequired: false,

      informedConsentRequired: true,

      multilingualSupported: true,

      status: "Active",

    },

  ],

  /* -----------------------------------------------------------------
     Data Validation
  ----------------------------------------------------------------- */

  validation: {

    requiredFields: true,

    duplicateDetection: true,

    rangeValidation: true,

    consistencyValidation: true,

    completenessValidation: true,

    automatedValidation: true,

    supervisorReview: true,

  },

  /* -----------------------------------------------------------------
     Data Quality Standards
  ----------------------------------------------------------------- */

  qualityStandards: {

    accuracy: true,

    completeness: true,

    consistency: true,

    timeliness: true,

    reliability: true,

    validity: true,

    integrity: true,

  },

  /* -----------------------------------------------------------------
     Ethical Compliance
  ----------------------------------------------------------------- */

  ethics: {

    ethicsApprovalSupported: true,

    informedConsentSupported: true,

    confidentialityProtected: true,

    anonymizationSupported: true,

    dataProtectionCompliant: true,

    auditLoggingEnabled: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    performanceIndicators: true,

    indicatorRegistry: true,

    baselinesAndTargets: true,

    progressTracking: true,

    evidenceRepository: true,

    evaluationFramework: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Supported Data Sources
  ----------------------------------------------------------------- */

  supportedSources: [

    "Internal Systems",

    "Research Management",

    "Finance",

    "Human Resources",

    "Project Management",

    "Grant Management",

    "Publication Database",

    "Learning Management System",

    "External APIs",

    "Government Databases",

    "Partner Institutions",

  ],

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    roleBasedAccess: true,

    approvalWorkflow: true,

    versionControl: true,

    auditTrail: true,

    retentionPolicyEnabled: true,

    enterpriseReporting: true,

  },

};