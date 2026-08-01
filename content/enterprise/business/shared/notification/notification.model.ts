/* =====================================================================
   Notification Model
===================================================================== */

import type { BaseEntity }

from "@/content/enterprise/core/models/baseEntity";

import type {

    NotificationPriority,

    NotificationStatus

} from "./notification.types";

export interface Notification extends BaseEntity {

    recipientId: string;

    title: string;

    message: string;

    priority: NotificationPriority;

    status: NotificationStatus;

    entityType?: string;

    entityId?: string;

    createdAt: Date;

    readAt?: Date;

}