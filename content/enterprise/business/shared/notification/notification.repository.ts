import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

    Notification

} from "./notification.model";

export interface NotificationRepository

extends BaseRepository<Notification> {

    findUnread(

        recipientId: string

    ): Promise<Notification[]>;

}