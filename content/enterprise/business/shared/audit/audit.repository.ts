/* =====================================================================
   Audit Repository
===================================================================== */

import type { BaseRepository } from

"@/content/enterprise/core/repositories/BaseRepository";

import type { AuditLog } from "./audit.model";

export interface AuditRepository

extends BaseRepository<AuditLog> {

  findByEntity(

    entityId: string

  ): Promise<AuditLog[]>;

  findByUser(

    userId: string

  ): Promise<AuditLog[]>;

}