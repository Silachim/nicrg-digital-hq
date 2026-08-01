import type {

    Notification

} from "./notification.model";

export class NotificationService {

    send(

        notification: Notification

    ): Notification {

        return notification;

    }

    markAsRead(

        notification: Notification

    ): Notification {

        return {

            ...notification,

            status: "Read",

            readAt: new Date()

        };

    }

}