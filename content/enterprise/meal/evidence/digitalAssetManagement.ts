/* =====================================================================
   Enterprise Digital Asset Management System (EDAMS)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Digital Asset Management
===================================================================== */

export const digitalAssetManagement: T.DigitalAssetManagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-digital-asset-management",

  code: "NICRG-EDAMS-001",

  version: "1.0.0",

  badge: "Digital Assets",

  title: "Enterprise Digital Asset Management System",

  description:
    "Enterprise platform for managing the complete lifecycle of digital media, knowledge assets, publications, visual content, datasets, and reusable organizational resources.",

  status: "Active",

  owner: "Enterprise Digital Assets Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Asset Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "DA-001",

      code: "ASSET-001",

      title: "Sample Digital Asset",

      description:
        "Illustrative enterprise digital asset.",

      assetType: "Photo",

      category: "Programme",

      owner: "",

      creator: "",

      department: "",

      projectId: "",

      programmeId: "",

      fileName: "",

      fileFormat: "",

      fileSize: 0,

      resolution: "",

      duration: "",

      language: "",

      createdDate: "",

      publishedDate: "",

      archivedDate: "",

      expiryDate: "",

      lifecycleStatus: "Draft",

      copyrightStatus: "Owned",

      licensingModel: "Internal",

      consentStatus: "Approved",

      watermarkEnabled: false,

      geolocation: "",

      metadata: {},

      tags: [],

      collections: [],

      linkedEvidence: [],

      derivedAssets: [],

      previewAvailable: true,

      aiSummary: "",

      aiKeywords: [],

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Asset Types
  ----------------------------------------------------------------- */

  assetTypes: [

    "Photo",

    "Video",

    "Audio",

    "Document",

    "Presentation",

    "Infographic",

    "Dataset",

    "GIS Layer",

    "Drone Imagery",

    "Satellite Image",

    "Animation",

    "Illustration",

    "Publication",

    "Template",

    "Brand Asset",

  ],

  /* -----------------------------------------------------------------
     Lifecycle Status
  ----------------------------------------------------------------- */

  lifecycleStatuses: [

    "Draft",

    "Under Review",

    "Approved",

    "Published",

    "Archived",

    "Disposed",

  ],

  /* -----------------------------------------------------------------
     Copyright Status
  ----------------------------------------------------------------- */

  copyrightStatuses: [

    "Owned",

    "Licensed",

    "Open",

    "Restricted",

    "Third Party",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    lifecycleManagement: true,

    mediaLibrary: true,

    metadataManagement: true,

    taxonomyManagement: true,

    renditionGeneration: true,

    thumbnailGeneration: true,

    previewGeneration: true,

    versionControl: true,

    derivativeAssetManagement: true,

    watermarking: true,

    secureSharing: true,

    expirationLinks: true,

    collections: true,

    geotagging: true,

    multilingualSupport: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    objectRecognition: true,

    sceneDetection: true,

    opticalCharacterRecognition: true,

    speechToText: true,

    multilingualTranscription: true,

    automaticTagging: true,

    semanticSearch: true,

    duplicateDetection: true,

    contentSummarization: true,

    recommendationEngine: true,

  },

  /* -----------------------------------------------------------------
     Rights & Consent
  ----------------------------------------------------------------- */

  rightsManagement: {

    copyrightTracking: true,

    licensingManagement: true,

    consentManagement: true,

    usageRestrictions: true,

    expirationMonitoring: true,

    legalReview: true,

    auditHistory: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    assetUtilization: true,

    storageConsumption: true,

    assetDownloads: true,

    mediaReuse: true,

    lifecyclePerformance: true,

    metadataCompleteness: true,

    contentGrowth: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    evidenceRepository: true,

    evidenceVerification: true,

    evidenceQualityManagement: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    communicationsDomain: true,

    researchDomain: true,

    analyticsDomain: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    digitalAssetPolicy: true,

    retentionManagement: true,

    archivalPolicy: true,

    roleBasedAccess: true,

    encryption: true,

    immutableAuditTrail: true,

    versionControl: true,

    enterpriseCompliance: true,

    continuousMonitoring: true,

  },

};