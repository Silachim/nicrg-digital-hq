/* =====================================================================
   Audit Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {

    AuditAction,

    AuditEntityType

} from "./audit.types";

export interface AuditLog extends BaseEntity {

    entityType: AuditEntityType;

    entityId: string;

    action: AuditAction;

    performedBy: string;

    performedAt: Date;

    previousValues?: Record<string, unknown>;

    newValues?: Record<string, unknown>;

    ipAddress?: string;

    device?: string;

    remarks?: string;

}