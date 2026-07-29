/**
 * ============================================================
 * NICRG Research Module
 * File: types.ts
 * Version: 3.0.0
 *
 * Purpose:
 * Master type definitions for the NICRG Research Module.
 * These interfaces define the architecture for all
 * Strategic Research Clusters, dashboards, publications,
 * partnerships, research programmes, and knowledge assets.
 *
 * This file serves as the single source of truth for
 * all research-related data models.
 * ============================================================
 */

/* ============================================================
   SECTION 1
   Utility Types
============================================================ */

export type ID = string;

export type Slug = string;

export type URLString = string;

export type ISODate = string;

export type EmailAddress = string;

export type PhoneNumber = string;

/* ============================================================
   Color System
============================================================ */

export type ThemeColor =
  | "emerald"
  | "blue"
  | "purple"
  | "amber"
  | "rose"
  | "cyan"
  | "indigo"
  | "orange"
  | "green"
  | "red"
  | "slate";

/* ============================================================
   Icon System
============================================================ */

export type IconName =
  | "graduation"
  | "book"
  | "book-open"
  | "briefcase"
  | "users"
  | "user"
  | "shield"
  | "heart"
  | "cpu"
  | "database"
  | "globe"
  | "building"
  | "landmark"
  | "microscope"
  | "search"
  | "file"
  | "newspaper"
  | "calendar"
  | "award"
  | "target"
  | "lightbulb"
  | "rocket"
  | "chart"
  | "chart-bar"
  | "chart-line"
  | "handshake"
  | "network"
  | "mail"
  | "phone"
  | "location"
  | "download"
  | "external-link"
  | "policy"
  | "innovation"
  | "research"
  | "community"
  | "education"
  | "health"
  | "economy"
  | "environment";

/* ============================================================
   Status Types
============================================================ */

export type Status =
  | "Active"
  | "Growing"
  | "Building"
  | "Launching"
  | "Emerging"
  | "Developing"
  | "Expanding"
  | "Implemented"
  | "Excellent"
  | "Strong"
  | "Moderate"
  | "Low"
  | "High"
  | "Critical"
  | "Planned"
  | "Completed"
  | "On Track"
  | "At Risk"
  | "Recruiting"
  | "Pipeline"
  | "Operational"
  | "Prospective"
  | "Inactive";

/* ============================================================
   Priority Types
============================================================ */

export type Priority =
  | "Critical"
  | "High"
  | "Medium"
  | "Low";

/* ============================================================
   Organization Types
============================================================ */

export type OrganizationType =
  | "Government"
  | "University"
  | "Research Institute"
  | "NGO"
  | "Development Partner"
  | "Private Sector"
  | "Foundation"
  | "Multilateral"
  | "Community Organization";

/* ============================================================
   Publication Types
============================================================ */

export type PublicationType =
  | "Journal Article"
  | "Book"
  | "Book Chapter"
  | "Conference Paper"
  | "Policy Brief"
  | "Technical Report"
  | "White Paper"
  | "Working Paper"
  | "Dataset";

/* ============================================================
   Resource Types
============================================================ */

export type ResourceType =
  | "Dataset"
  | "Toolkit"
  | "Guide"
  | "Framework"
  | "Policy Brief"
  | "Report"
  | "Presentation"
  | "Template"
  | "Manual";

/* ============================================================
   Event Types
============================================================ */

export type EventType =
  | "Conference"
  | "Workshop"
  | "Seminar"
  | "Webinar"
  | "Roundtable"
  | "Training"
  | "Symposium"
  | "Policy Dialogue";

/* ============================================================
   Link Object
============================================================ */

export interface Link {
  label: string;
  href: URLString;
  external?: boolean;
}

/* ============================================================
   Image Object
============================================================ */

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/* ============================================================
   Metadata
============================================================ */

export interface Metadata {
  createdAt?: ISODate;
  updatedAt?: ISODate;
  createdBy?: string;
  updatedBy?: string;
  version?: string;
}
/* ============================================================
   SECTION 2
   Shared UI Components
============================================================ */

/* ============================================================
   Badge
============================================================ */

export interface Badge {
  text: string;
  color?: ThemeColor;
  icon?: IconName;
}

/* ============================================================
   Button
============================================================ */

export interface ActionButton {
  label: string;
  href: URLString;
  icon?: IconName;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  external?: boolean;
}

/* ============================================================
   Statistic Card
============================================================ */

export interface Statistic {
  label: string;
  value: string | number;
  suffix?: string;
  prefix?: string;
  icon?: IconName;
  color?: ThemeColor;
}

/* ============================================================
   KPI Metric
============================================================ */

export interface KPIMetric {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  status?: Status;
  color?: ThemeColor;
  description?: string;
}

/* ============================================================
   Progress Indicator
============================================================ */

export interface ProgressIndicator {
  title: string;
  progress: number;
  status: Status;
  description?: string;
}

/* ============================================================
   Highlight Card
============================================================ */

export interface Highlight {
  title: string;
  description: string;
  icon?: IconName;
  color?: ThemeColor;
}

/* ============================================================
   Feature Card
============================================================ */

export interface Feature {
  id: ID;
  title: string;
  description: string;
  icon?: IconName;
  color?: ThemeColor;
}

/* ============================================================
   Quote
============================================================ */

export interface Quote {
  quote: string;
  author: string;
  position?: string;
  organization?: string;
  image?: ImageAsset;
}

/* ============================================================
   Timeline Item
============================================================ */

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  status?: Status;
}

/* ============================================================
   Section Header
============================================================ */

export interface SectionHeader {
  badge: string;
  title: string;
  description: string;
}

/* ============================================================
   Hero Statistics
============================================================ */

export interface HeroStatistic {
  label: string;
  value: string | number;
}

/* ============================================================
   Hero Section
============================================================ */

export interface ClusterHeroProps
  extends SectionHeader {

  subtitle?: string;

  image?: ImageAsset;

  statistics: HeroStatistic[];

  primaryAction: ActionButton;

  secondaryAction?: ActionButton;
}

/* ============================================================
   Dashboard Summary
============================================================ */

export interface DashboardSummary {
  currentPhase: string;
  reportingCycle: string;
  framework: string;
  lastUpdated: string;
}

/* ============================================================
   Dashboard Overview
============================================================ */

export interface DashboardOverview {
  badge: string;

  title: string;

  description: string;

  summary: DashboardSummary;

  metrics: KPIMetric[];

  indicators: ProgressIndicator[];
}

/* ============================================================
   Callout
============================================================ */

export interface Callout {
  title: string;
  description: string;
  icon?: IconName;
  color?: ThemeColor;
}

/* ============================================================
   Quick Link
============================================================ */

export interface QuickLink {
  title: string;
  href: URLString;
  icon?: IconName;
}

/* ============================================================
   Social Link
============================================================ */

export interface SocialLink {
  platform: string;
  href: URLString;
  icon?: IconName;
}

/* ============================================================
   Download Item
============================================================ */

export interface DownloadItem {
  title: string;
  description?: string;
  file: URLString;
  type: ResourceType;
}
/* ============================================================
   SECTION 3
   Cluster Identity & Strategic Direction
============================================================ */

/* ============================================================
   Vision
============================================================ */

export interface Vision {
  statement: string;
}

/* ============================================================
   Mission
============================================================ */

export interface Mission {
  statement: string;
}

/* ============================================================
   Philosophy
============================================================ */

export interface Philosophy {
  title: string;
  description: string;
}

/* ============================================================
   Core Value
============================================================ */

export interface CoreValue {
  id: ID;
  title: string;
  description: string;
  icon?: IconName;
}

/* ============================================================
   Strategic Objective
============================================================ */

export interface StrategicObjective {
  id: ID;
  title: string;
  description?: string;
  priority: Priority;
}

/* ============================================================
   Strategic Priority
============================================================ */

export interface StrategicPriority {
  id: ID;
  title: string;
  description: string;
  timeframe?: string;
  status?: Status;
}

/* ============================================================
   Strategic Goal
============================================================ */

export interface StrategicGoal {
  id: ID;
  title: string;
  description: string;
  indicators?: string[];
}

/* ============================================================
   Focus Area
============================================================ */

export interface FocusArea {
  id: ID;
  title: string;
  description: string;
  icon?: IconName;
}

/* ============================================================
   Cluster Overview
============================================================ */

export interface ClusterOverviewProps
  extends SectionHeader {

  vision: string;

  mission: string;

  objectives: string[];

  highlights: Highlight[];
}

/* ============================================================
   Cluster Narrative
============================================================ */

export interface ClusterNarrative {
  introduction: string;

  background: string;

  rationale: string;

  significance: string;

  futureDirection: string;
}

/* ============================================================
   Cluster Identity
============================================================ */

export interface ClusterIdentity {

  id: ID;

  slug: Slug;

  shortName: string;

  name: string;

  description: string;

  color: ThemeColor;

  icon: IconName;

  established?: string;
}

/* ============================================================
   Strategic Framework
============================================================ */

export interface StrategicFramework {

  vision: Vision;

  mission: Mission;

  philosophy: Philosophy;

  values: CoreValue[];

  objectives: StrategicObjective[];

  priorities: StrategicPriority[];

  goals: StrategicGoal[];
}

/* ============================================================
   Cluster Summary
============================================================ */

export interface ClusterSummary {

  identity: ClusterIdentity;

  overview: ClusterOverviewProps;

  framework: StrategicFramework;

  narrative?: ClusterNarrative;
}

/* ============================================================
   Development Alignment
============================================================ */

export interface SDGAlignment {

  goal: string;

  title: string;

  description: string;

  icon?: IconName;
}

/* ============================================================
   National Priority
============================================================ */

export interface NationalPriority {

  id: ID;

  title: string;

  description: string;

  sector: string;
}

/* ============================================================
   PolicyAlignment
============================================================ */

export interface PolicyAlignment {

  id: ID;

  title: string;

  description: string;

  organization?: string;

  link?: URLString;
}

/* ============================================================
   Expected Outcome
============================================================ */

export interface ExpectedOutcome {

  id: ID;

  title: string;

  description: string;

  timeframe?: string;

  indicators?: string[];
}

/* ============================================================
   Strategic Impact Framework
============================================================ */

export interface StrategicImpactFramework {

  sdgs: SDGAlignment[];

  nationalPriorities: NationalPriority[];

  policyAlignment: PolicyAlignment[];

  expectedOutcomes: ExpectedOutcome[];
}
/* ============================================================
   SECTION 4
   Research Areas, Themes, Priorities & Programmes
============================================================ */

/* ============================================================
   Research Area
============================================================ */

export interface ResearchArea {

  id: ID;

  title: string;

  shortTitle?: string;

  description: string;

  icon?: IconName;

  color?: ThemeColor;

  priority: Priority;

  status: Status;

  keywords: string[];

  objectives?: string[];

  methodologies?: string[];

  applications?: string[];
}

/* ============================================================
   Research Theme
============================================================ */

export interface ResearchTheme {

  id: ID;

  title: string;

  description: string;

  icon?: IconName;

  objectives: string[];

  researchAreas?: string[];

  expectedOutputs?: string[];

  sdgs?: string[];
}

/* ============================================================
   Strategic Research Priority
============================================================ */

export interface ResearchPriority {

  id: ID;

  title: string;

  description: string;

  justification: string;

  priority: Priority;

  timeframe?: string;

  status?: Status;
}

/* ============================================================
   Flagship Programme
============================================================ */

export interface FlagshipProgramme {

  id: ID;

  title: string;

  description: string;

  objectives: string[];

  expectedImpact: string[];

  duration?: string;

  status: Status;

  icon?: IconName;
}

/* ============================================================
   Research Methodology
============================================================ */

export interface ResearchMethodology {

  id: ID;

  title: string;

  description: string;

  qualitative?: boolean;

  quantitative?: boolean;

  mixedMethods?: boolean;

  interdisciplinary?: boolean;
}

/* ============================================================
   Research Capacity Area
============================================================ */

export interface ResearchCapacity {

  id: ID;

  title: string;

  description: string;

  activities: string[];

  beneficiaries: string[];
}

/* ============================================================
   Innovation Focus
============================================================ */

export interface InnovationFocus {

  id: ID;

  title: string;

  description: string;

  technologies?: string[];

  outcomes?: string[];
}

/* ============================================================
   Knowledge Translation
============================================================ */

export interface KnowledgeTranslation {

  id: ID;

  title: string;

  description: string;

  outputs: string[];

  audiences: string[];
}

/* ============================================================
   Policy Engagement
============================================================ */

export interface PolicyEngagement {

  id: ID;

  title: string;

  description: string;

  stakeholders: string[];

  expectedOutcomes: string[];
}

/* ============================================================
   Research Area Category
============================================================ */

export interface ResearchAreaCategory {

  id: ID;

  title: string;

  description: string;

  icon?: IconName;

  color?: ThemeColor;

  areas: ResearchArea[];
}

/* ============================================================
   Research Portfolio
============================================================ */

export interface ResearchPortfolio {

  researchAreas: ResearchArea[];

  themes: ResearchTheme[];

  priorities: ResearchPriority[];

  flagshipProgrammes: FlagshipProgramme[];

  methodologies: ResearchMethodology[];

  capacityBuilding: ResearchCapacity[];

  innovationFocus: InnovationFocus[];

  knowledgeTranslation: KnowledgeTranslation[];

  policyEngagement: PolicyEngagement[];
}

/* ============================================================
   Research Area Statistics
============================================================ */

export interface ResearchAreaStatistics {

  totalAreas: number;

  totalThemes: number;

  totalProgrammes: number;

  totalProjects: number;

  totalResearchers?: number;

  totalPartners?: number;
}

/* ============================================================
   Research Discipline
============================================================ */

export interface ResearchDiscipline {

  id: ID;

  title: string;

  description: string;

  parentCluster: ID;

  icon?: IconName;
}

/* ============================================================
   Cross-Cutting Theme
============================================================ */

export interface CrossCuttingTheme {

  id: ID;

  title: string;

  description: string;

  participatingClusters: ID[];

  expectedImpact: string[];
}
/* ============================================================
   SECTION 5
   Leadership, Governance & Research Personnel
============================================================ */

/* ============================================================
   Research Expertise
============================================================ */

export interface ResearchExpertise {

  id: ID;

  title: string;

  description?: string;
}

/* ============================================================
   Academic Qualification
============================================================ */

export interface AcademicQualification {

  degree: string;

  field: string;

  institution: string;

  year?: string;
}

/* ============================================================
   Social Profile
============================================================ */

export interface SocialProfile {

  platform: string;

  url: URLString;

  icon?: IconName;
}

/* ============================================================
   Leadership Member
============================================================ */

export interface LeadershipMember {

  id: ID;

  name: string;

  title: string;

  position: string;

  biography: string;

  email?: EmailAddress;

  phone?: PhoneNumber;

  image?: ImageAsset;

  expertise: ResearchExpertise[];

  qualifications?: AcademicQualification[];

  affiliations?: string[];

  socialProfiles?: SocialProfile[];

  status?: Status;
}

/* ============================================================
   Advisory Member
============================================================ */

export interface AdvisoryMember {

  id: ID;

  name: string;

  organization: string;

  position: string;

  expertise: string[];

  biography?: string;

  image?: ImageAsset;
}

/* ============================================================
   Executive Team Member
============================================================ */

export interface ExecutiveTeamMember {

  id: ID;

  name: string;

  office: string;

  responsibilities: string[];

  email?: EmailAddress;

  image?: ImageAsset;
}

/* ============================================================
   Research Fellow
============================================================ */

export interface ResearchFellow {

  id: ID;

  name: string;

  level:
    | "Senior Fellow"
    | "Research Fellow"
    | "Associate Fellow"
    | "Postdoctoral Fellow"
    | "Doctoral Fellow"
    | "Visiting Fellow";

  specialization: string[];

  biography?: string;

  institution?: string;

  email?: EmailAddress;

  image?: ImageAsset;

  status?: Status;
}

/* ============================================================
   Research Associate
============================================================ */

export interface ResearchAssociate {

  id: ID;

  name: string;

  specialization: string[];

  affiliation?: string;

  email?: EmailAddress;

  image?: ImageAsset;
}

/* ============================================================
   Graduate Researcher
============================================================ */

export interface GraduateResearcher {

  id: ID;

  name: string;

  programme: string;

  university: string;

  researchFocus: string[];

  supervisor?: string;
}

/* ============================================================
   Visiting Scholar
============================================================ */

export interface VisitingScholar {

  id: ID;

  name: string;

  institution: string;

  country: string;

  specialization: string[];

  duration?: string;
}

/* ============================================================
   Leadership Section
============================================================ */

export interface ClusterLeadershipProps
  extends SectionHeader {

  leader: LeadershipMember;

  executiveTeam: ExecutiveTeamMember[];

  researchFellows: ResearchFellow[];

  associates: ResearchAssociate[];

  graduateResearchers: GraduateResearcher[];

  visitingScholars: VisitingScholar[];
}

/* ============================================================
   Advisory Council
============================================================ */

export interface ClusterAdvisoryCouncil {

  badge: string;

  title: string;

  description: string;

  members: AdvisoryMember[];
}

/* ============================================================
   Governance Framework
============================================================ */

export interface GovernanceFramework {

  reportingLine: string;

  oversightBody: string;

  advisoryCouncil: string;

  executiveLeadership: string;

  reviewCycle: string;
}

/* ============================================================
   Organizational Structure
============================================================ */

export interface OrganizationalStructure {

  director: LeadershipMember;

  deputyDirector?: LeadershipMember;

  programmeLeads: LeadershipMember[];

  researchCoordinators: LeadershipMember[];

  administrativeLead?: LeadershipMember;
}

/* ============================================================
   Leadership Statistics
============================================================ */

export interface LeadershipStatistics {

  executiveMembers: number;

  advisoryMembers: number;

  fellows: number;

  associates: number;

  graduateResearchers: number;

  visitingScholars: number;
}

/* ============================================================
   Leadership Dashboard
============================================================ */

export interface LeadershipDashboard {

  statistics: LeadershipStatistics;

  governance: GovernanceFramework;

  structure: OrganizationalStructure;
}
/* ============================================================
   SECTION 6
   Projects, Publications & Knowledge Production
============================================================ */

/* ============================================================
   Project Team Member
============================================================ */

export interface ProjectTeamMember {

  id: ID;

  name: string;

  role: string;

  affiliation?: string;

  email?: EmailAddress;
}

/* ============================================================
   Project Milestone
============================================================ */

export interface ProjectMilestone {

  id: ID;

  title: string;

  description: string;

  dueDate?: ISODate;

  completed?: boolean;
}

/* ============================================================
   Research Project
============================================================ */

export interface ResearchProject {

  id: ID;

  slug: Slug;

  title: string;

  summary: string;

  description: string;

  status: Status;

  priority: Priority;

  startDate?: ISODate;

  endDate?: ISODate;

  duration?: string;

  principalInvestigator?: LeadershipMember;

  coInvestigators?: LeadershipMember[];

  projectTeam?: ProjectTeamMember[];

  researchAreas: string[];

  themes: string[];

  objectives: string[];

  expectedOutputs: string[];

  fundingSource?: string;

  budget?: number;

  collaborators?: string[];

  milestones?: ProjectMilestone[];

  keywords: string[];

  image?: ImageAsset;
}

/* ============================================================
   Publication Author
============================================================ */

export interface PublicationAuthor {

  id?: ID;

  name: string;

  affiliation?: string;

  corresponding?: boolean;
}

/* ============================================================
   Publication
============================================================ */

export interface Publication {

  id: ID;

  title: string;

  abstract?: string;

  type: PublicationType;

  year: number;

  journal?: string;

  publisher?: string;

  volume?: string;

  issue?: string;

  pages?: string;

  doi?: string;

  isbn?: string;

  url?: URLString;

  authors: PublicationAuthor[];

  keywords: string[];

  citation?: string;

  openAccess?: boolean;

  featured?: boolean;
}

/* ============================================================
   Policy Brief
============================================================ */

export interface PolicyBrief {

  id: ID;

  title: string;

  summary: string;

  publicationDate?: ISODate;

  audience: string[];

  recommendations: string[];

  download?: URLString;

  featured?: boolean;
}

/* ============================================================
   Technical Report
============================================================ */

export interface TechnicalReport {

  id: ID;

  title: string;

  description: string;

  publicationDate?: ISODate;

  reportNumber?: string;

  download?: URLString;
}

/* ============================================================
   White Paper
============================================================ */

export interface WhitePaper {

  id: ID;

  title: string;

  summary: string;

  publicationDate?: ISODate;

  download?: URLString;
}

/* ============================================================
   Dataset
============================================================ */

export interface ResearchDataset {

  id: ID;

  title: string;

  description: string;

  format: string;

  size?: string;

  download?: URLString;

  license?: string;

  citation?: string;
}

/* ============================================================
   Software / Tool
============================================================ */

export interface ResearchTool {

  id: ID;

  title: string;

  description: string;

  version?: string;

  repository?: URLString;

  documentation?: URLString;

  openSource?: boolean;
}

/* ============================================================
   Patent / Innovation
============================================================ */

export interface InnovationOutput {

  id: ID;

  title: string;

  description: string;

  category:
    | "Patent"
    | "Prototype"
    | "Software"
    | "Framework"
    | "Technology"
    | "Innovation";

  status: Status;

  year?: number;
}

/* ============================================================
   Knowledge Repository
============================================================ */

export interface KnowledgeRepository {

  publications: Publication[];

  policyBriefs: PolicyBrief[];

  technicalReports: TechnicalReport[];

  whitePapers: WhitePaper[];

  datasets: ResearchDataset[];

  tools: ResearchTool[];

  innovations: InnovationOutput[];
}

/* ============================================================
   Project Portfolio
============================================================ */

export interface ClusterProjectsProps
  extends SectionHeader {

  projects: ResearchProject[];
}

/* ============================================================
   Publications Section
============================================================ */

export interface ClusterPublicationsProps
  extends SectionHeader {

  publications: Publication[];
}
/* ============================================================
   SECTION 7
   Partnerships, Funding, Innovation & Capacity Building
============================================================ */

/* ============================================================
   Partner Organization
============================================================ */

export interface PartnerOrganization {

  id: ID;

  name: string;

  shortName?: string;

  type: OrganizationType;

  country?: string;

  website?: URLString;

  logo?: ImageAsset;

  description: string;

  status: Status;
}

/* ============================================================
   Partnership Contact
============================================================ */

export interface PartnershipContact {

  name: string;

  position: string;

  email?: EmailAddress;

  phone?: PhoneNumber;
}

/* ============================================================
   Strategic Partnership
============================================================ */

export interface StrategicPartnership {

  id: ID;

  partner: PartnerOrganization;

  category:
    | "Research"
    | "Policy"
    | "Funding"
    | "Academic"
    | "Industry"
    | "Community"
    | "International";

  objectives: string[];

  activities: string[];

  startDate?: ISODate;

  endDate?: ISODate;

  contact?: PartnershipContact;

  status: Status;
}

/* ============================================================
   Funding Opportunity
============================================================ */

export interface FundingOpportunity {

  id: ID;

  title: string;

  sponsor: string;

  description: string;

  amount?: number;

  currency?: string;

  deadline?: ISODate;

  eligibility: string[];

  website?: URLString;

  status: Status;
}

/* ============================================================
   Grant Award
============================================================ */

export interface GrantAward {

  id: ID;

  title: string;

  sponsor: string;

  amount?: number;

  currency?: string;

  year: number;

  principalInvestigator: string;

  collaborators?: string[];

}

/* ============================================================
   Innovation Initiative
============================================================ */

export interface InnovationInitiative {

  id: ID;

  title: string;

  description: string;

  objectives: string[];

  outputs: string[];

  technologies?: string[];

  status: Status;
}

/* ============================================================
   Capacity Building Programme
============================================================ */

export interface CapacityBuildingProgramme {

  id: ID;

  title: string;

  description: string;

  audience: string[];

  deliveryMode:
    | "Workshop"
    | "Training"
    | "Mentorship"
    | "Certificate"
    | "Hybrid"
    | "Online";

  duration?: string;

  status: Status;
}

/* ============================================================
   Fellowship Programme
============================================================ */

export interface FellowshipProgramme {

  id: ID;

  title: string;

  description: string;

  eligibility: string[];

  duration: string;

  benefits: string[];

  applicationLink?: URLString;

  status: Status;
}

/* ============================================================
   Internship Programme
============================================================ */

export interface InternshipProgramme {

  id: ID;

  title: string;

  description: string;

  duration: string;

  eligibility: string[];

  applicationLink?: URLString;

  status: Status;
}

/* ============================================================
   Mentorship Programme
============================================================ */

export interface MentorshipProgramme {

  id: ID;

  title: string;

  description: string;

  mentors: string[];

  targetAudience: string[];

}

/* ============================================================
   Community Engagement
============================================================ */

export interface CommunityEngagement {

  id: ID;

  title: string;

  description: string;

  beneficiaries: string[];

  partners?: string[];

  outcomes?: string[];
}

/* ============================================================
   Cluster Partnerships Section
============================================================ */

export interface ClusterPartnershipsProps
  extends SectionHeader {

  partners: StrategicPartnership[];
}

/* ============================================================
   Opportunities Section
============================================================ */

export interface ClusterOpportunitiesProps
  extends SectionHeader {

  funding: FundingOpportunity[];

  fellowships: FellowshipProgramme[];

  internships: InternshipProgramme[];

  capacityBuilding: CapacityBuildingProgramme[];

  mentorships: MentorshipProgramme[];
}

/* ============================================================
   Collaboration Ecosystem
============================================================ */

export interface CollaborationEcosystem {

  partnerships: StrategicPartnership[];

  grants: GrantAward[];

  innovation: InnovationInitiative[];

  communityEngagement: CommunityEngagement[];

  opportunities: ClusterOpportunitiesProps;
}
/* ============================================================
   SECTION 8
   Resources, Events, News & Public Engagement
============================================================ */

/* ============================================================
   Knowledge Resource
============================================================ */

export interface KnowledgeResource {

  id: ID;

  title: string;

  description: string;

  type: ResourceType;

  category?: string;

  downloadUrl?: URLString;

  externalUrl?: URLString;

  fileSize?: string;

  featured?: boolean;

  image?: ImageAsset;

  publishedAt?: ISODate;
}

/* ============================================================
   Resource Category
============================================================ */

export interface ResourceCategory {

  id: ID;

  title: string;

  description?: string;

  icon?: IconName;

  resources: KnowledgeResource[];
}

/* ============================================================
   Event Speaker
============================================================ */

export interface EventSpeaker {

  id: ID;

  name: string;

  title: string;

  organization?: string;

  image?: ImageAsset;
}

/* ============================================================
   Research Event
============================================================ */

export interface ResearchEvent {

  id: ID;

  slug: Slug;

  title: string;

  description: string;

  type: EventType;

  startDate: ISODate;

  endDate?: ISODate;

  venue?: string;

  city?: string;

  country?: string;

  virtual?: boolean;

  registrationUrl?: URLString;

  speakers?: EventSpeaker[];

  organizers?: string[];

  status: Status;

  featured?: boolean;
}

/* ============================================================
   Media Mention
============================================================ */

export interface MediaMention {

  id: ID;

  outlet: string;

  title: string;

  summary?: string;

  publishedAt: ISODate;

  url?: URLString;

  image?: ImageAsset;
}

/* ============================================================
   News Article
============================================================ */

export interface NewsArticle {

  id: ID;

  slug: Slug;

  title: string;

  excerpt: string;

  content?: string;

  image?: ImageAsset;

  author?: string;

  publishedAt: ISODate;

  tags?: string[];

  featured?: boolean;
}

/* ============================================================
   Newsletter
============================================================ */

export interface Newsletter {

  id: ID;

  title: string;

  issue: string;

  publishedAt: ISODate;

  downloadUrl?: URLString;
}

/* ============================================================
   Frequently Asked Question
============================================================ */

export interface FAQItem {

  id: ID;

  question: string;

  answer: string;

  category?: string;
}

/* ============================================================
   Testimonial
============================================================ */

export interface Testimonial {

  id: ID;

  name: string;

  position?: string;

  organization?: string;

  quote: string;

  image?: ImageAsset;
}

/* ============================================================
   Resource Library
============================================================ */

export interface ClusterResourcesProps
  extends SectionHeader {

  categories: ResourceCategory[];

  featuredResources: KnowledgeResource[];
}

/* ============================================================
   Events Section
============================================================ */

export interface ClusterEventsProps
  extends SectionHeader {

  upcoming: ResearchEvent[];

  past: ResearchEvent[];
}

/* ============================================================
   News Section
============================================================ */

export interface ClusterNewsProps
  extends SectionHeader {

  featured: NewsArticle[];

  articles: NewsArticle[];

  mediaMentions?: MediaMention[];
}

/* ============================================================
   FAQ Section
============================================================ */

export interface ClusterFAQProps
  extends SectionHeader {

  faqs: FAQItem[];
}

/* ============================================================
   Public Engagement
============================================================ */

export interface PublicEngagement {

  resources: ClusterResourcesProps;

  events: ClusterEventsProps;

  news: ClusterNewsProps;

  newsletters: Newsletter[];

  testimonials: Testimonial[];

  faq: ClusterFAQProps;
}
/* ============================================================
   SECTION 9
   Contact, CTA, Dashboard & Executive Intelligence
============================================================ */

/* ============================================================
   Contact Person
============================================================ */

export interface ContactPerson {

  name: string;

  title: string;

  email: EmailAddress;

  phone?: PhoneNumber;

  image?: ImageAsset;
}

/* ============================================================
   Office Address
============================================================ */

export interface OfficeAddress {

  address: string;

  city: string;

  state?: string;

  country: string;

  postalCode?: string;
}

/* ============================================================
   Contact Section
============================================================ */

export interface ClusterContactProps
  extends SectionHeader {

  director: ContactPerson;

  secretariat?: ContactPerson;

  office: OfficeAddress;

  collaborationEmail?: EmailAddress;

  generalEmail?: EmailAddress;

  officeHours?: string;

  website?: URLString;

  socialLinks?: SocialProfile[];
}

/* ============================================================
   Call To Action
============================================================ */

export interface ClusterCTAProps
  extends SectionHeader {

  primaryAction: ActionButton;

  secondaryAction?: ActionButton;

  tertiaryAction?: ActionButton;
}

/* ============================================================
   Dashboard Metric
============================================================ */

export interface DashboardMetric {

  id: ID;

  title: string;

  value: number | string;

  suffix?: string;

  prefix?: string;

  icon?: IconName;

  color?: ThemeColor;

  status: Status;

  description?: string;
}

/* ============================================================
   Dashboard Indicator
============================================================ */

export interface DashboardIndicator {

  id: ID;

  title: string;

  progress: number;

  status: Status;

  target?: number;

  description?: string;
}

/* ============================================================
   Dashboard Card
============================================================ */

export interface DashboardCard {

  id: ID;

  title: string;

  value: string | number;

  icon?: IconName;

  color?: ThemeColor;

  href?: URLString;
}

/* ============================================================
   Dashboard Widget
============================================================ */

export interface DashboardWidget {

  id: ID;

  title: string;

  component: string;

  order: number;

  enabled: boolean;
}

/* ============================================================
   Executive Dashboard
============================================================ */

export interface ClusterDashboard {

  badge: string;

  title: string;

  description: string;

  summary: DashboardSummary;

  metrics: DashboardMetric[];

  indicators: DashboardIndicator[];

  widgets?: DashboardWidget[];

  priorities: string[];

  outlook: {

    vision: string;

    nextMilestone: string;

    strategicGoal: string;

  };
}

/* ============================================================
   Executive Insight
============================================================ */

export interface ExecutiveInsight {

  id: ID;

  title: string;

  description: string;

  priority: Priority;

  recommendation: string;
}

/* ============================================================
   Analytics Snapshot
============================================================ */

export interface AnalyticsSnapshot {

  totalProjects: number;

  activeProjects: number;

  totalPublications: number;

  policyBriefs: number;

  partnerships: number;

  researchers: number;

  fundingAwards: number;

  events: number;

  downloads: number;

  websiteVisitors?: number;
}

/* ============================================================
   Monitoring & Evaluation
============================================================ */

export interface MonitoringFramework {

  reportingCycle: string;

  reportingPeriod: string;

  evaluationFramework: string;

  lastUpdated: ISODate;

  nextReview: ISODate;
}

/* ============================================================
   Executive Intelligence
============================================================ */

export interface ExecutiveIntelligence {

  insights: ExecutiveInsight[];

  analytics: AnalyticsSnapshot;

  monitoring: MonitoringFramework;
}

/* ============================================================
   Institutional Performance
============================================================ */

export interface InstitutionalPerformance {

  researchCapacity: number;

  knowledgeTranslation: number;

  partnershipGrowth: number;

  fundingPerformance: number;

  communityImpact: number;

  institutionalVisibility: number;

  overallScore: number;
}

/* ============================================================
   Executive Report
============================================================ */

export interface ExecutiveReport {

  dashboard: ClusterDashboard;

  intelligence: ExecutiveIntelligence;

  performance: InstitutionalPerformance;
}
/* ============================================================
   SECTION 10
   Master Cluster Models, Registries & Helper Types
============================================================ */

/* ============================================================
   Search Result
============================================================ */

export interface SearchResult {

  id: ID;

  title: string;

  description: string;

  type:
    | "Cluster"
    | "Research Area"
    | "Project"
    | "Publication"
    | "Policy Brief"
    | "News"
    | "Resource"
    | "Event";

  href: URLString;

  icon?: IconName;

  keywords?: string[];
}

/* ============================================================
   Global Search Index
============================================================ */

export interface SearchIndex {

  clusters: SearchResult[];

  researchAreas: SearchResult[];

  projects: SearchResult[];

  publications: SearchResult[];

  resources: SearchResult[];

  events: SearchResult[];

  news: SearchResult[];
}

/* ============================================================
   AI Recommendation
============================================================ */

export interface AIRecommendation {

  id: ID;

  title: string;

  description: string;

  priority: Priority;

  confidence: number;

  category:
    | "Research"
    | "Funding"
    | "Partnership"
    | "Publication"
    | "Policy"
    | "Operations";

  action: string;
}

/* ============================================================
   Executive Intelligence Panel
============================================================ */

export interface ExecutiveIntelligencePanel {

  generatedAt: ISODate;

  recommendations: AIRecommendation[];

  insights: ExecutiveInsight[];

  alerts: string[];
}

/* ============================================================
   Research Cluster
============================================================ */

export interface ResearchCluster {

  /* ---------- Identity ---------- */

  id: ID;

  slug: Slug;

  shortName: string;

  name: string;

  /* ---------- Core Sections ---------- */

  hero: ClusterHeroProps;

  overview: ClusterOverviewProps;

  portfolio: ResearchPortfolio;

  /* ---------- Leadership ---------- */

  leadership: ClusterLeadershipProps;

  advisoryCouncil?: ClusterAdvisoryCouncil;

  /* ---------- Research Outputs ---------- */

  projects: ClusterProjectsProps;

  publications: ClusterPublicationsProps;

  knowledgeRepository?: KnowledgeRepository;

  /* ---------- Collaboration ---------- */

  partnerships: ClusterPartnershipsProps;

  opportunities: ClusterOpportunitiesProps;

  collaboration?: CollaborationEcosystem;

  /* ---------- Engagement ---------- */

  resources: ClusterResourcesProps;

  events?: ClusterEventsProps;

  news: ClusterNewsProps;

  faq: ClusterFAQProps;

  /* ---------- Institutional ---------- */

  impact?: StrategicImpactFramework;

  dashboard?: ClusterDashboard;

  executiveReport?: ExecutiveReport;

  /* ---------- Contact ---------- */

  contact: ClusterContactProps;

  cta: ClusterCTAProps;

  /* ---------- Metadata ---------- */

  metadata?: Metadata;
}

/* ============================================================
   Cluster Registry
============================================================ */

export interface ResearchClusterRegistry {

  clusterA: ResearchCluster;

  clusterB: ResearchCluster;

  clusterC: ResearchCluster;

  clusterD: ResearchCluster;

  clusterE: ResearchCluster;
}

/* ============================================================
   Navigation Item
============================================================ */

export interface ClusterNavigationItem {

  id: ID;

  label: string;

  href: URLString;

  icon?: IconName;
}

/* ============================================================
   Breadcrumb
============================================================ */

export interface BreadcrumbItem {

  label: string;

  href: URLString;
}

/* ============================================================
   Route Parameters
============================================================ */

export interface ClusterRouteParams {

  slug: Slug;
}

/* ============================================================
   Generic API Response
============================================================ */

export interface ApiResponse<T> {

  success: boolean;

  message?: string;

  data: T;
}

/* ============================================================
   Generic Paginated Response
============================================================ */

export interface PaginatedResponse<T> {

  items: T[];

  total: number;

  page: number;

  pageSize: number;

  totalPages: number;
}

/* ============================================================
   Module Export Types
============================================================ */

export type ClusterCollection = ResearchCluster[];

export type ClusterMap = Record<Slug, ResearchCluster>;

export type ClusterLookup = Record<ID, ResearchCluster>;

/* ============================================================
   Future Extension Hooks
============================================================ */

export interface ExtensionHooks {

  searchIndex?: SearchIndex;

  executiveIntelligence?: ExecutiveIntelligencePanel;

  analytics?: AnalyticsSnapshot;

  metadata?: Metadata;
}