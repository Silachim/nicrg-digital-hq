/* =====================================================================
   Notification Channel
===================================================================== */

export const NotificationChannel = {

  EMAIL: "Email",

  SMS: "SMS",

  WHATSAPP: "WhatsApp",

  PUSH: "Push Notification",

  IN_APP: "In-App",

  MICROSOFT_TEAMS: "Microsoft Teams",

  SLACK: "Slack",

  VOICE: "Voice",

  WEBHOOK: "Webhook",

  API: "API"

} as const;

export type NotificationChannel =
  typeof NotificationChannel[keyof typeof NotificationChannel];