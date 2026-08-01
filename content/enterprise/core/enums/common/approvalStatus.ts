/* =====================================================================
   Approval Status
===================================================================== */

export const ApprovalStatus = {

  DRAFT: "Draft",

  SUBMITTED: "Submitted",

  UNDER_REVIEW: "Under Review",

  APPROVED: "Approved",

  CONDITIONALLY_APPROVED: "Conditionally Approved",

  REJECTED: "Rejected",

  RETURNED: "Returned",

  CANCELLED: "Cancelled",

  EXPIRED: "Expired"

} as const;

export type ApprovalStatus =
  typeof ApprovalStatus[keyof typeof ApprovalStatus];