/* =====================================================================
   Entity Status
   NICRG Enterprise Platform
===================================================================== */

export const EntityStatus = {

  DRAFT: "Draft",

  ACTIVE: "Active",

  INACTIVE: "Inactive",

  PENDING: "Pending",

  APPROVED: "Approved",

  REJECTED: "Rejected",

  SUSPENDED: "Suspended",

  ARCHIVED: "Archived",

  DEPRECATED: "Deprecated",

  DELETED: "Deleted"

} as const;

export type EntityStatus =
  typeof EntityStatus[keyof typeof EntityStatus];