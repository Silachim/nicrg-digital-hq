/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Publications Shared Types
 *
 * Centralized types for all publication components.
 *
 * --------------------------------------------------------
 */


// --------------------------------------------------------
// Publication Overview
// --------------------------------------------------------

export type PublicationCategory = {
  title: string;

  description: string;

  icon:
    | "journal"
    | "book"
    | "policy"
    | "report"
    | "conference"
    | "resource";
};


export type PublicationsOverviewProps = {
  badge?: string;

  title: string;

  description: string;

  categories: readonly PublicationCategory[];
};


// --------------------------------------------------------
// Publication Collections
// --------------------------------------------------------

export type PublicationCollection = {
  title: string;

  description: string;

  total: string;

  icon:
    | "books"
    | "journals"
    | "reports"
    | "policy"
    | "proceedings"
    | "theses"
    | "magazines"
    | "resources";

  href?: string;
};


// --------------------------------------------------------
// Publication Library
// --------------------------------------------------------

export type Publication = {
  title: string;

  authors: string;

  type: string;

  journal: string;

  year: string;

  researchArea: string;

  href?: string;
};


// --------------------------------------------------------
// Featured Publication
// --------------------------------------------------------

export type FeaturedPublication = {
  title: string;

  authors: string;

  journal: string;

  year: string;

  summary: string;

  href?: string;
};


// --------------------------------------------------------
// Publication Timeline
// --------------------------------------------------------

export type PublicationTimelineItem = {
  year: string;

  title: string;

  description: string;

  status?: string;
};


// --------------------------------------------------------
// Publication Metrics / Statistics
// --------------------------------------------------------

export type PublicationMetric = {
  value: string;

  label: string;

  description?: string;
};


// --------------------------------------------------------
// Research Impact
// --------------------------------------------------------

export type PublicationImpactItem = {
  title: string;

  description: string;

  outcome: string;
};
// --------------------------------------------------------
// Publication CTA
// --------------------------------------------------------

export type PublicationButton = {
  label: string;

  href?: string;
};


export type PublicationCTAProps = {
  title: string;

  description: string;

  primaryButton: PublicationButton;

  secondaryButton: PublicationButton;
};