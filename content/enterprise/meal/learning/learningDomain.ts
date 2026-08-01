/* =====================================================================
   Enterprise Learning Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { knowledgeRepository } from "./knowledgeRepository";
import { lessonsLearned } from "./lessonsLearned";
import { bestPractices } from "./bestPractices";
import { communitiesOfPractice } from "./communitiesOfPractice";
import { knowledgeSharing } from "./knowledgeSharing";
import { innovationManagement } from "./innovationManagement";
import { learningDashboard } from "./learningDashboard";

/* =====================================================================
   Enterprise Learning Domain
===================================================================== */

export const learningDomain: T.LearningDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "learning-domain",

  code: "NICRG-MEAL-LEARNING-001",

  version: "1.0.0",

  badge: "Learning",

  title: "Enterprise Learning Domain",

  description:
    "Enterprise learning services supporting institutional knowledge, organizational learning, innovation, collaboration, expertise development, organizational memory, and continuous improvement across the NICRG ecosystem.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    knowledgeRepository,

    lessonsLearned,

    bestPractices,

    communitiesOfPractice,

    knowledgeSharing,

    innovationManagement,

    learningDashboard,

  },

  /* -----------------------------------------------------------------
     Enterprise Learning Services
  ----------------------------------------------------------------- */

  services: {

    knowledgeManagement: true,

    enterpriseKnowledgeRepository: true,

    organizationalLearning: true,

    institutionalMemoryManagement: true,

    lessonManagement: true,

    bestPracticeManagement: true,

    expertiseManagement: true,

    communityManagement: true,

    mentoringManagement: true,

    collaborationManagement: true,

    knowledgeDistribution: true,

    knowledgeReuse: true,

    knowledgeDiscovery: true,

    knowledgeGovernance: true,

    innovationLifecycleManagement: true,

    researchTranslation: true,

    organizationalCapabilityDevelopment: true,

    continuousImprovementManagement: true,

    organizationalMaturityAssessment: true,

    executiveLearningIntelligence: true,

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

    "Strategy",

    "Operations",

    "Digital Platform",

  ],

  /* -----------------------------------------------------------------
     Supported Knowledge Sources
  ----------------------------------------------------------------- */

  supportedKnowledgeSources: [

    "Planning",

    "Monitoring",

    "Evaluation",

    "Accountability",

    "Risk Management",

    "Quality Assurance",

    "Research",

    "Innovation",

    "Operations",

    "Human Resources",

    "Finance",

    "Governance",

    "Executive Decisions",

    "External Partnerships",

  ],

  /* -----------------------------------------------------------------
     Enterprise Capabilities
  ----------------------------------------------------------------- */

  capabilities: [

    "Institutional Knowledge",

    "Organizational Learning",

    "Knowledge Governance",

    "Knowledge Discovery",

    "Institutional Memory",

    "Expertise Networks",

    "Knowledge Collaboration",

    "Innovation Management",

    "Research Translation",

    "Knowledge Reuse",

    "Organizational Capability Building",

    "Continuous Improvement",

    "Learning Intelligence",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Executive Learning Reports",

    "Knowledge Repository Reports",

    "Lessons Learned Reports",

    "Best Practice Reports",

    "Innovation Portfolio Reports",

    "Community Performance Reports",

    "Knowledge Utilization Reports",

    "Organizational Learning Maturity Reports",

    "Institutional Memory Reports",

  ],

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    riskQualityDomain: true,

    evidenceRepository: true,

    analyticsDomain: true,

    researchDomain: true,

    strategyDomain: true,

    humanResourcesDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseKnowledgeGovernance: true,

    roleBasedAccess: true,

    peerReview: true,

    approvalWorkflow: true,

    auditTrail: true,

    taxonomyManagement: true,

    metadataStandards: true,

    versionControl: true,

    retentionManagement: true,

    qualityAssurance: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};