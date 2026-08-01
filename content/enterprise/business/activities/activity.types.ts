/* =====================================================================
   Activity Types
===================================================================== */

export type ActivityStatus =

  | "Draft"
  | "Planned"
  | "In Progress"
  | "Completed"
  | "Cancelled"
  | "On Hold";

export type ActivityPriority =

  | "Low"
  | "Medium"
  | "High"
  | "Critical";