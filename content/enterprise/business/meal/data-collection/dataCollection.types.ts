/* =====================================================================
   Data Collection Types
===================================================================== */

export type CollectionMethod =

  | "Manual"
  | "Survey"
  | "Observation"
  | "Import"
  | "API";

export type CollectionStatus =

  | "Draft"
  | "Submitted"
  | "Verified"
  | "Approved"
  | "Rejected";