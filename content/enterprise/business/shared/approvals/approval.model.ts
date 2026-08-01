/* =====================================================================
   Approval Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {

    ApprovalStatus,

    ApprovalDecision

} from "./approval.types";

export interface Approval extends BaseEntity {

    entityType: string;

    entityId: string;

    requestedBy: string;

    assignedTo: string;

    status: ApprovalStatus;

    decision?: ApprovalDecision;

    requestedAt: Date;

    decidedAt?: Date;

    comments?: string;

}