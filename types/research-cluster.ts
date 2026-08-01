/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters
 * Master Type Definitions
 * Version: 1.0.0
 *
 * Purpose:
 * Centralized TypeScript interfaces used by all
 * Strategic Research Clusters.
 * --------------------------------------------------------
 */

export interface ClusterStatistic {
  researchAreas: number;
  researchThemes: number;
  projects: number;
  researchers: number;
}

export interface ClusterButton {
  label: string;
  href: string;
}

export interface ClusterHero {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  statistics: ClusterStatistic;
  primaryButton: ClusterButton;
  secondaryButton: ClusterButton;
}

export interface ClusterNavigationItem {
  id: string;
  label: string;
}

export interface ClusterNavigation {
  items: ClusterNavigationItem[];
}

export interface ClusterOverview {
  badge: string;
  title: string;
  description: string;
  overview: string;
  vision: string;
  mission: string;
  strategicPriorities: string[];
  sdgs: string[];
}

export interface ClusterResearchArea {
  id: string;
  title: string;
  description: string;
}

export interface ClusterResearchAreas {
  badge: string;
  title: string;
  description: string;
  researchAreas: ClusterResearchArea[];
}

export interface ClusterTheme {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface ClusterThemes {
  badge: string;
  title: string;
  description: string;
  themes: ClusterTheme[];
}

export interface ClusterProject {
  id: string;
  title: string;
  summary: string;

  status:
    | "Planned"
    | "Active"
    | "Growing"
    | "Completed";

  timeline: string;

  partners: string[];

  thematicArea: string;
}

export interface ClusterProjects {
  badge: string;
  title: string;
  description: string;
  projects: ClusterProject[];
}

export interface ClusterPublication {
  id: string;
  title: string;

  type:
    | "Journal Article"
    | "Book"
    | "Book Chapter"
    | "Policy Brief"
    | "Technical Report"
    | "Conference Paper"
    | "Dataset"
    | "Working Paper"
    | "Toolkit"
    | "White Paper";

  year: string;
  citation: string;
  url?: string;
}

export interface ClusterPublications {
  badge: string;
  title: string;
  description: string;
  publications: ClusterPublication[];
}

export interface ClusterPartner {
  id: string;
  name: string;

  category:
    | "University"
    | "Government"
    | "Industry"
    | "NGO"
    | "Development Partner"
    | "International Organization";

  description: string;
  collaborationAreas: string[];
}

export interface ClusterPartnerships {
  badge: string;
  title: string;
  description: string;
  partners: ClusterPartner[];
}

export interface ClusterImpactArea {
  id: string;
  title: string;
  description: string;
  beneficiaries: string[];
  icon: string;
}

export interface ClusterImpact {
  badge: string;
  title: string;
  description: string;
  impactAreas: ClusterImpactArea[];
  sdgs: string[];
  longTermVision: string;
}

export interface ClusterLeader {
  name: string;
  position: string;
  credentials: string;
  biography: string;
  expertise: string[];
}

export interface ClusterLeadership {
  badge: string;
  title: string;
  description: string;

  director: ClusterLeader;

  deputyDirector: ClusterLeader;

  secretariat: ClusterLeader;

  responsibilities: string[];
}

export interface ClusterResource {
  id: string;
  title: string;
  description: string;
  type: string;
  year: string;
  format: string;
  downloadable: boolean;
}

export interface ClusterResources {
  badge: string;
  title: string;
  description: string;
  resources: ClusterResource[];
}

export interface ClusterNewsItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  featured?: boolean;
}

export interface ClusterNews {
  badge: string;
  title: string;
  description: string;
  news: ClusterNewsItem[];
}

export interface ClusterOpportunity {
  id: string;
  title: string;

  category:
    | "Research Fellowship"
    | "Postdoctoral Fellowship"
    | "Graduate Research"
    | "Internship"
    | "Collaboration"
    | "Consultancy"
    | "Research Grant"
    | "Volunteer";

  description: string;
  eligibility: string;
  status: "Open" | "Upcoming" | "Planned";
}

export interface ClusterOpportunities {
  badge: string;
  title: string;
  description: string;
  opportunities: ClusterOpportunity[];
}

export interface ClusterFAQItem {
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

export interface ClusterFAQ {
  badge: string;
  title: string;
  description: string;
  faqs: ClusterFAQItem[];
}

export interface ClusterContactPerson {
  name: string;
  position: string;
  email: string;
  phone?: string;
}

export interface ClusterContact {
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

export interface ResearchClusterData {
  hero: ClusterHero;

  navigation: ClusterNavigation;

  overview: ClusterOverview;

  researchAreas: ClusterResearchAreas;

  themes: ClusterThemes;

  projects: ClusterProjects;

  publications: ClusterPublications;

  partnerships: ClusterPartnerships;

  impact: ClusterImpact;

  leadership: ClusterLeadership;

  resources: ClusterResources;

  news: ClusterNews;

  opportunities: ClusterOpportunities;

  faq: ClusterFAQ;

  contact: ClusterContact;
}