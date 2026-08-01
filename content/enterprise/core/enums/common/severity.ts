/* =====================================================================
   Severity
===================================================================== */

export const Severity = {

  INFORMATION: "Information",

  LOW: "Low",

  MODERATE: "Moderate",

  HIGH: "High",

  SEVERE: "Severe",

  CRITICAL: "Critical"

} as const;

export type Severity =
  typeof Severity[keyof typeof Severity];