/* =====================================================================
   Approval Types
===================================================================== */

export type ApprovalStatus =

    | "Pending"
    | "Approved"
    | "Rejected"
    | "Cancelled";

export type ApprovalDecision =

    | "Approve"
    | "Reject";