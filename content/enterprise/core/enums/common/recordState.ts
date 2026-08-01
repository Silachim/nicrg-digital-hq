/* =====================================================================
   Record State
===================================================================== */

export const RecordState = {

  ENABLED: "Enabled",

  DISABLED: "Disabled",

  LOCKED: "Locked",

  READ_ONLY: "Read Only",

  HIDDEN: "Hidden"

} as const;

export type RecordState =
  typeof RecordState[keyof typeof RecordState];