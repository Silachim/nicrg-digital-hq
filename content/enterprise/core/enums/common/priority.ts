/* =====================================================================
   Priority
===================================================================== */

export const Priority = {

  LOWEST: "Lowest",

  LOW: "Low",

  MEDIUM: "Medium",

  HIGH: "High",

  HIGHEST: "Highest",

  CRITICAL: "Critical"

} as const;

export type Priority =
  typeof Priority[keyof typeof Priority];