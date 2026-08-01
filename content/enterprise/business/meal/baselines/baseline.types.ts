/* =====================================================================
   Baseline Types
===================================================================== */

export type BaselineStatus =

  | "Draft"
  | "Verified"
  | "Approved"
  | "Archived";

export type BaselineSource =

  | "Survey"
  | "Assessment"
  | "Administrative Data"
  | "Observation"
  | "Research"
  | "Other";