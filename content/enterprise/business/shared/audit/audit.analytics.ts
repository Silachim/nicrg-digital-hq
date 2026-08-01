/* =====================================================================
   Audit Analytics
===================================================================== */

import type { AuditLog } from "./audit.model";

export class AuditAnalytics {

  static totalLogs(

    logs: AuditLog[]

  ): number {

    return logs.length;

  }

  static byEntity(

    logs: AuditLog[],

    entityType: string

  ): AuditLog[] {

    return logs.filter(

      log =>

        log.entityType === entityType

    );

  }

  static byUser(

    logs: AuditLog[],

    userId: string

  ): AuditLog[] {

    return logs.filter(

      log =>

        log.performedBy === userId

    );

  }

  static byAction(

    logs: AuditLog[],

    action: string

  ): AuditLog[] {

    return logs.filter(

      log =>

        log.action === action

    );

  }

}