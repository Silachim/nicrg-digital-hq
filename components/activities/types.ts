/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Activities Shared Types
 *
 * Shared types for activities components.
 *
 * --------------------------------------------------------
 */


export type ActivityHero = {
  badge: string;
  title: string;
  description: string;
};


export type ActivityOverview = {
  title: string;
  description: string;
};


export type ActivityStatistic = {
  label: string;
  value: string | number;
};


export type ActivityEvent = {
  title: string;
  date: string;
  location: string;
};


export type ActivitiesDashboardProps = {
  hero: ActivityHero;

  overview: ActivityOverview;

  statistics: ActivityStatistic[];

  events: ActivityEvent[];
};


/**
 * Section Divider Types
 */

export type ActivitiesSectionDividerProps = {
  badge?: string;

  title?: string;

  description?: string;

  className?: string;
};