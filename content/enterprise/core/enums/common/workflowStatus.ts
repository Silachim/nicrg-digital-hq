/* =====================================================================
   Workflow Status
===================================================================== */

export const WorkflowStatus = {

  DRAFT: "Draft",

  READY: "Ready",

  RUNNING: "Running",

  WAITING: "Waiting",

  ON_HOLD: "On Hold",

  ESCALATED: "Escalated",

  COMPLETED: "Completed",

  CANCELLED: "Cancelled",

  FAILED: "Failed",

  TERMINATED: "Terminated"

} as const;

export type WorkflowStatus =
  typeof WorkflowStatus[keyof typeof WorkflowStatus];