/* =====================================================================
   Audit Action
===================================================================== */

export const AuditAction = {

  CREATE: "Create",

  UPDATE: "Update",

  DELETE: "Delete",

  VIEW: "View",

  EXPORT: "Export",

  IMPORT: "Import",

  LOGIN: "Login",

  LOGOUT: "Logout",

  APPROVE: "Approve",

  REJECT: "Reject",

  SUBMIT: "Submit",

  ASSIGN: "Assign",

  ESCALATE: "Escalate",

  ARCHIVE: "Archive",

  RESTORE: "Restore"

} as const;

export type AuditAction =
  typeof AuditAction[keyof typeof AuditAction];