/* =====================================================================
   Visibility
===================================================================== */

export const Visibility = {

  PRIVATE: "Private",

  INTERNAL: "Internal",

  DEPARTMENT: "Department",

  ORGANIZATION: "Organization",

  PARTNER: "Partner",

  PUBLIC: "Public",

  CONFIDENTIAL: "Confidential",

  RESTRICTED: "Restricted"

} as const;

export type Visibility =
  typeof Visibility[keyof typeof Visibility];