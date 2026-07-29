/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * File: types.ts
 * Part 1 of 2
 * Version: 2.0.0
 *
 * Purpose:
 * Shared interfaces for all Strategic Research
 * Cluster components.
 *
 * Part 1 includes:
 * • Shared entities
 * • Hero
 * • Overview
 * • Research Areas
 * • Themes
 * • Leadership
 * • Projects
 * • Partnerships
 * --------------------------------------------------------
 */

/* ========================================================
   Shared Types
======================================================== */

export interface ClusterLink {
  label: string;
  href: string;
}

export interface ClusterStatistic {
  label: string;
  value: string | number;
  description?: string;
}

export interface ClusterHighlight {
  title: string;
  description: string;
}

export interface ClusterTimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface ClusterTag {
  id: string;
  name: string;
}

export interface ClusterMetric {
  label: string;
  value: string | number;
}

export interface ClusterContactPerson {
  name: string;
  position: string;
  email: string;
  phone?: string;
}

/* ========================================================
   Hero
======================================================== */

export interface ClusterHeroProps {
  badge: string;
  title: string;
  description: string;
  image?: string;
  primaryAction: ClusterLink;
  secondaryAction?: ClusterLink;
  statistics?: ClusterStatistic[];
}

/* ========================================================
   Overview
======================================================== */

export interface ClusterOverviewProps {
  badge: string;
  title: string;
  description: string;
  vision: string;
  mission: string;
  objectives: string[];
  highlights?: ClusterHighlight[];
}

/* ========================================================
   Research Areas
======================================================== */

export interface ResearchArea {
  id: string;

  title: string;

  description: string;

  keywords: string[];

  priority?: "High" | "Medium" | "Emerging";

  status?:
    | "Active"
    | "Planned"
    | "Developing";

  icon?: string;
}

export interface ClusterResearchAreasProps {
  badge: string;

  title: string;

  description: string;

  areas: ResearchArea[];
}

/* ========================================================
   Research Themes
======================================================== */

export interface ResearchTheme {
  id: string;

  title: string;

  description: string;

  objectives: string[];

  icon?: string;
}

export interface ClusterThemesProps {
  badge: string;

  title: string;

  description: string;

  themes: ResearchTheme[];
}

/* ========================================================
   Leadership
======================================================== */

export interface ClusterLeader {
  id: string;

  name: string;

  position: string;

  credentials?: string;

  biography: string;

  expertise: string[];

  image?: string;

  email?: string;

  phone?: string;
}

export interface ClusterLeadershipProps {
  badge: string;

  title: string;

  description: string;

  leader: ClusterLeader;

  deputy?: ClusterLeader;

  committee?: ClusterLeader[];
}

/* ========================================================
   Research Projects
======================================================== */

export interface ResearchProject {
  id: string;

  title: string;

  summary: string;

  status:
    | "Planned"
    | "Ongoing"
    | "Completed";

  timeline: string;

  lead?: string;

  partners?: string[];

  funding?: string;

  outputs?: string[];

  tags?: string[];
}

export interface ClusterProjectsProps {
  badge: string;

  title: string;

  description: string;

  projects: ResearchProject[];
}

/* ========================================================
   Strategic Partnerships
======================================================== */

export interface StrategicPartner {
  id: string;

  name: string;

  category:
    | "University"
    | "Government"
    | "Industry"
    | "NGO"
    | "Development Partner"
    | "Research Institute"
    | "Community"
    | "International Organization";

  description: string;

  country?: string;

  status:
    | "Prospective"
    | "Active"
    | "Strategic";

  website?: string;

  logo?: string;
}

export interface ClusterPartnershipsProps {
  badge: string;

  title: string;

  description: string;

  partners: StrategicPartner[];
}
/* ========================================================
   Publications
======================================================== */

export interface ClusterPublication {
  id: string;

  title: string;

  type:
    | "Journal Article"
    | "Book"
    | "Book Chapter"
    | "Policy Brief"
    | "Technical Report"
    | "Working Paper"
    | "Conference Paper"
    | "Dataset"
    | "White Paper";

  authors: string[];

  year: number;

  publisher?: string;

  journal?: string;

  doi?: string;

  url?: string;

  abstract?: string;

  featured?: boolean;
}

export interface ClusterPublicationsProps {
  badge: string;

  title: string;

  description: string;

  publications: ClusterPublication[];
}

/* ========================================================
   Opportunities
======================================================== */

export interface ClusterOpportunity {
  id: string;

  title: string;

  type:
    | "Research Fellowship"
    | "Internship"
    | "Scholarship"
    | "Grant"
    | "Volunteer"
    | "Consultancy"
    | "Research Assistantship"
    | "Training";

  description: string;

  eligibility: string;

  deadline?: string;

  status:
    | "Open"
    | "Upcoming"
    | "Closed";

  applicationUrl?: string;
}

export interface ClusterOpportunitiesProps {
  badge: string;

  title: string;

  description: string;

  opportunities: ClusterOpportunity[];
}

/* ========================================================
   Impact
======================================================== */

export interface ImpactArea {
  id: string;

  title: string;

  description: string;

  beneficiaries: string[];

  icon:
    | "policy"
    | "education"
    | "society"
    | "innovation"
    | "global";
}

export interface ClusterImpactProps {
  badge: string;

  title: string;

  description: string;

  impactAreas: ImpactArea[];

  sdgs: string[];

  longTermVision: string;
}

/* ========================================================
   Resources
======================================================== */

export type ResourceType =
  | "Dataset"
  | "Policy Brief"
  | "Technical Report"
  | "Toolkit"
  | "Framework"
  | "White Paper"
  | "Guide"
  | "Book"
  | "Teaching Resource"
  | "Media Resource";

export interface ClusterResource {
  id: string;

  title: string;

  description: string;

  type: ResourceType;

  year: string;

  format: string;

  downloadable: boolean;

  url?: string;
}

export interface ClusterResourcesProps {
  badge: string;

  title: string;

  description: string;

  resources: ClusterResource[];
}

/* ========================================================
   News
======================================================== */

export type NewsCategory =
  | "Announcement"
  | "Conference"
  | "Workshop"
  | "Seminar"
  | "Funding Call"
  | "Publication"
  | "Event";

export interface ClusterNewsItem {
  id: string;

  title: string;

  summary: string;

  category: NewsCategory;

  date: string;

  featured?: boolean;

  url?: string;
}

export interface ClusterNewsProps {
  badge: string;

  title: string;

  description: string;

  news: ClusterNewsItem[];
}

/* ========================================================
   Frequently Asked Questions
======================================================== */

export interface FAQItem {
  id: string;

  question: string;

  answer: string;

  category:
    | "General"
    | "Research"
    | "Collaboration"
    | "Funding"
    | "Publications"
    | "Students";
}

export interface ClusterFAQProps {
  badge: string;

  title: string;

  description: string;

  faqs: FAQItem[];
}

/* ========================================================
   Contact
======================================================== */

export interface ClusterContactProps {
  badge: string;

  title: string;

  description: string;

  director: ClusterContactPerson;

  secretariat: ClusterContactPerson;

  officeAddress: string;

  website?: string;

  collaborationEmail: string;

  officeHours: string;
}

/* ========================================================
   Call To Action
======================================================== */

export interface ClusterCTAProps {
  badge: string;

  title: string;

  description: string;

  primaryAction: ClusterLink;

  secondaryAction?: ClusterLink;
}

/* ========================================================
   Master Cluster Model
   (Future CMS/API Ready)
======================================================== */

export interface ResearchCluster {
  id: string;

  slug: string;

  shortName: string;

  name: string;

  description: string;

  hero: ClusterHeroProps;

  overview: ClusterOverviewProps;

  researchAreas: ResearchArea[];

  themes: ResearchTheme[];

  leadership: ClusterLeadershipProps;

  projects: ResearchProject[];

  partnerships: StrategicPartner[];

  publications: ClusterPublication[];

  opportunities: ClusterOpportunity[];

  impact: ClusterImpactProps;

  resources: ClusterResource[];

  news: ClusterNewsItem[];

  faqs: FAQItem[];

  contact: ClusterContactProps;

  cta: ClusterCTAProps;
}