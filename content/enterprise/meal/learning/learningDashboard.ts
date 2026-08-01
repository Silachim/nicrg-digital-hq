/* =====================================================================
   Executive Learning & Organizational Intelligence Center
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Executive Learning Dashboard
===================================================================== */

export const learningDashboard: T.LearningDashboard = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-learning-dashboard",

  code: "NICRG-MEAL-LD-001",

  version: "1.0.0",

  badge: "Learning Intelligence",

  title: "Executive Learning & Organizational Intelligence Center",

  description:
    "Executive intelligence dashboard for monitoring organizational learning maturity, institutional knowledge, innovation performance, collaboration, expertise development, and enterprise knowledge utilization.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  refreshFrequency: "Real-Time",

  /* -----------------------------------------------------------------
     Executive KPI Cards
  ----------------------------------------------------------------- */

  executiveMetrics: {

    organizationalLearningIndex: true,

    institutionalKnowledgeIndex: true,

    knowledgeReuseRate: true,

    lessonsCaptured: true,

    lessonsValidated: true,

    lessonsReused: true,

    bestPracticeAdoptionRate: true,

    collaborationIndex: true,

    communityHealthIndex: true,

    innovationIndex: true,

    innovationPipelineValue: true,

    knowledgeSharingReach: true,

    expertiseCoverageIndex: true,

    organizationalMemoryHealth: true,

  },

  /* -----------------------------------------------------------------
     Executive Widgets
  ----------------------------------------------------------------- */

  widgets: [

    "Learning Maturity Scorecard",

    "Knowledge Repository Growth",

    "Lessons Learned Trends",

    "Best Practice Adoption",

    "Knowledge Reuse Heat Map",

    "Communities of Practice Health",

    "Expertise Coverage Matrix",

    "Knowledge Gap Analysis",

    "Innovation Pipeline",

    "Benefits Realization",

    "Knowledge Sharing Performance",

    "Executive Learning Alerts",

    "AI Emerging Themes",

    "Organizational Knowledge Graph",

  ],

  /* -----------------------------------------------------------------
     Executive Alerts
  ----------------------------------------------------------------- */

  alerts: {

    knowledgeLossRisk: true,

    decliningKnowledgeReuse: true,

    inactiveCommunities: true,

    innovationPipelineDelay: true,

    expertiseGapDetected: true,

    criticalLessonNotImplemented: true,

    bestPracticeAdoptionDecline: true,

    organizationalLearningRisk: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    emergingKnowledgeThemes: true,

    knowledgeGapPrediction: true,

    expertiseRecommendation: true,

    innovationForecasting: true,

    learningTrendAnalysis: true,

    organizationalMemoryAnalysis: true,

    executiveRecommendations: true,

    enterpriseKnowledgeGraph: true,

  },

  /* -----------------------------------------------------------------
     Benchmarking
  ----------------------------------------------------------------- */

  benchmarking: {

    programmeComparison: true,

    projectComparison: true,

    departmentComparison: true,

    clusterComparison: true,

    regionalComparison: true,

    historicalComparison: true,

    enterpriseBenchmarking: true,

  },

  /* -----------------------------------------------------------------
     Executive Actions
  ----------------------------------------------------------------- */

  executiveActions: {

    launchKnowledgeCampaign: true,

    createCommunityOfPractice: true,

    promoteBestPractice: true,

    initiateInnovationProject: true,

    assignKnowledgeOwner: true,

    exportExecutiveReport: true,

    notifyLeadership: true,

    scheduleLearningReview: true,

  },

  /* -----------------------------------------------------------------
     Dashboard Integration
  ----------------------------------------------------------------- */

  integrations: {

    knowledgeRepository: true,

    lessonsLearned: true,

    bestPractices: true,

    communitiesOfPractice: true,

    knowledgeSharing: true,

    innovationManagement: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    riskQualityDomain: true,

    evidenceRepository: true,

    analyticsDomain: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Visualization
  ----------------------------------------------------------------- */

  visualization: {

    executiveScorecards: true,

    trendCharts: true,

    heatMaps: true,

    networkGraphs: true,

    organizationalKnowledgeGraph: true,

    radarCharts: true,

    benchmarkCharts: true,

    drillDownAnalytics: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    executiveAccessOnly: true,

    roleBasedPermissions: true,

    auditTrail: true,

    dashboardVersioning: true,

    automatedReporting: true,

    boardReporting: true,

    enterpriseCompliance: true,

    continuousMonitoring: true,

  },

};