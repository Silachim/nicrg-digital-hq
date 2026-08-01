/* =====================================================================
   Audit Service
===================================================================== */

import type { AuditLog } from "./audit.model";

export class AuditService {

    create(

        log: AuditLog

    ): AuditLog {

        return {

            ...log,

            performedAt:

                log.performedAt ?? new Date()

        };

    }

    record(

        logs: AuditLog[],

        log: AuditLog

    ): AuditLog[] {

        return [

            ...logs,

            this.create(log)

        ];

    }

}