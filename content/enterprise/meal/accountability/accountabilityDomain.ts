/* =====================================================================
   Enterprise Accountability Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { stakeholderRegistry } from "./stakeholderRegistry";
import { feedbackManagement } from "./feedbackManagement";
import { complaintsManagement } from "./complaintsManagement";
import { grievanceRedress } from "./grievanceRedress";
import { stakeholderEngagement } from "./stakeholderEngagement";
import { experienceIntelligence } from "./experienceIntelligence";
import { accountabilityDashboard } from "./accountabilityDashboard";

/* =====================================================================
   Enterprise Accountability Domain
===================================================================== */

export const accountabilityDomain: T.AccountabilityDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "accountability-domain",

  code: "NICRG-MEAL-ACCOUNTABILITY-001",

  version: "1.0.0",

  badge: "Accountability",

  title: "Enterprise Accountability Domain",

  description:
    "Enterprise accountability services supporting stakeholder relationships, institutional trust, governance, transparency, participation, complaints resolution, experience intelligence, and organizational accountability across the NICRG ecosystem.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    stakeholderRegistry,

    feedbackManagement,

    complaintsManagement,

    grievanceRedress,

    stakeholderEngagement,

    experienceIntelligence,

    accountabilityDashboard,

  },

  /* -----------------------------------------------------------------
     Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    stakeholderRelationshipManagement: true,

    stakeholderSegmentation: true,

    stakeholderEngagementManagement: true,

    voiceOfStakeholdersManagement: true,

    complaintCaseManagement: true,

    grievanceGovernance: true,

    mediationManagement: true,

    transparencyManagement: true,

    disclosureManagement: true,

    institutionalTrustManagement: true,

    reputationManagement: true,

    experienceManagement: true,

    satisfactionManagement: true,

    accountabilityPerformanceManagement: true,

    executiveStakeholderIntelligence: true,

    stakeholderRiskMonitoring: true,

    communityParticipationManagement: true,

    partnershipRelationshipManagement: true,

  },

  /* -----------------------------------------------------------------
     Accountability Scope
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

  ],

  /* -----------------------------------------------------------------
     Supported Stakeholders
  ----------------------------------------------------------------- */

  supportedStakeholders: [

    "Communities",

    "Beneficiaries",

    "Donors",

    "Government",

    "Regulators",

    "Board",

    "Executive Leadership",

    "Employees",

    "Volunteers",

    "Researchers",

    "Academic Institutions",

    "Development Partners",

    "Civil Society",

    "Private Sector",

    "Media",

    "General Public",

  ],

  /* -----------------------------------------------------------------
     Enterprise Capabilities
  ----------------------------------------------------------------- */

  capabilities: [

    "Institutional Trust Management",

    "Stakeholder Intelligence",

    "Voice of Stakeholders",

    "Transparency & Disclosure",

    "Complaints Governance",

    "Grievance Resolution",

    "Experience Intelligence",

    "Reputation Monitoring",

    "Community Participation",

    "Executive Accountability",

    "Continuous Organizational Learning",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Executive Accountability Reports",

    "Stakeholder Intelligence Reports",

    "Trust & Reputation Reports",

    "Engagement Performance Reports",

    "Complaint & Grievance Reports",

    "Experience Intelligence Reports",

    "Board Accountability Reports",

    "Institutional Transparency Reports",

  ],

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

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

    transparencyRequirements: true,

    roleBasedAccess: true,

    auditTrail: true,

    qualityAssurance: true,

    versionControl: true,

    continuousImprovement: true,

    executiveOversight: true,

  },

};