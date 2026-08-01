/* =====================================================================
   Audit Types
===================================================================== */

export type AuditAction =

    | "Create"
    | "Update"
    | "Delete"
    | "Approve"
    | "Reject"
    | "Assign"
    | "Activate"
    | "Deactivate"
    | "Archive"
    | "Restore";

export type AuditEntityType =

    | "Organization"
    | "Program"
    | "Project"
    | "Activity"
    | "Indicator"
    | "Baseline"
    | "Target"
    | "Report"
    | "Budget"
    | "Procurement"
    | "User"
    | "Other";