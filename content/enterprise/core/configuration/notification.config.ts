/* =====================================================================
   Notification Configuration
===================================================================== */

export const NOTIFICATION_CONFIG = Object.freeze({

  enabled: true,

  defaultChannel: "In-App",

  fallbackChannel: "Email",

  enableEmail: true,

  enableSMS: false,

  enableWhatsApp: false,

  enablePushNotifications: true,

  retryAttempts: 3,

  retryIntervalMinutes: 5,

  batching: {

    enabled: true,

    intervalMinutes: 10

  }

});