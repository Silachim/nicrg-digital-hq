/* =====================================================================
   Audit Workflow
===================================================================== */

import type { AuditLog } from "./audit.model";

export class AuditWorkflow {

  static record(

    log: AuditLog

  ): AuditLog {

    return {

      ...log,

      performedAt:

        log.performedAt ?? new Date()

    };

  }

}