/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Component Types
 * Programmes
 *
 * Purpose:
 * Shared TypeScript definitions for
 * Programme components and content.
 *
 * --------------------------------------------------------
 */

export type ProgrammeIcon =
  | "users"
  | "graduation"
  | "handshake"
  | "microscope"
  | "landmark"
  | "book"
  | "globe";


export type Category = {
  title: string;
  description: string;
  icon: ProgrammeIcon;
};


export type ProgrammeFeature = {
  title: string;
  description: string;
  category: string;
};


export type ProgrammeMetric = {
  value: string;
  label: string;
  description: string;
};


export type ProgrammeTimelineItem = {
  year: string;
  title: string;
  description: string;
  status: string;
};


export type ProgrammesOverviewProps = {
  badge: string;
  title: string;
  description: string;
  categories: Category[];
};


export type ProgrammesCategoryProps = {
  badge: string;
  title: string;
  description: string;
  categories: Category[];
};