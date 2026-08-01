/* =====================================================================
   Yes / No
===================================================================== */

export const YesNo = {

  YES: "Yes",

  NO: "No"

} as const;

export type YesNo =
  typeof YesNo[keyof typeof YesNo];