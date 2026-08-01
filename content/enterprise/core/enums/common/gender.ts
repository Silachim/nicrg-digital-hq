/* =====================================================================
   Gender
===================================================================== */

export const Gender = {

  MALE: "Male",

  FEMALE: "Female",

  NON_BINARY: "Non-Binary",

  PREFER_NOT_TO_SAY: "Prefer Not To Say",

  OTHER: "Other"

} as const;

export type Gender =
  typeof Gender[keyof typeof Gender];