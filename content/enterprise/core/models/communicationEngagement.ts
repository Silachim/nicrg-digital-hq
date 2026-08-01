/* =====================================================================
   Enterprise Communication & Engagement Model (ECEM)
   NICRG Enterprise Platform

   Description:
   Unified enterprise model for notifications, messaging,
   alerts, broadcasts, communication preferences,
   subscriptions, delivery tracking, engagement,
   campaigns, and communication templates.
===================================================================== */

import * as T from "../types";

import { Identity } from "./identity";
import { Metadata } from "./metadata";
import { Lifecycle } from "./lifecycle";

/* =====================================================================
   Communication Channel
===================================================================== */

export interface CommunicationChannel {

  id: T.Identifier;

  code: T.Code;

  name:
    | "Email"
    | "SMS"
    | "WhatsApp"
    | "Push"
    | "InApp"
    | "Teams"
    | "Slack"
    | "Voice"
    | "Webhook"
    | "API";

}

/* =====================================================================
   Recipient
===================================================================== */

export interface Recipient {

  identity: Identity;

  preferredChannel?: CommunicationChannel;

}

/* =====================================================================
   Communication Template
===================================================================== */

export interface CommunicationTemplate {

  id: T.Identifier;

  code: T.Code;

  title: string;

  subject?: string;

  body: string;

  language?: string;

}

/* =====================================================================
   Notification
===================================================================== */

export interface Notification {

  id: T.Identifier;

  title: string;

  message: string;

  priority?:
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

}

/* =====================================================================
   Alert
===================================================================== */

export interface Alert {

  id: T.Identifier;

  severity:
    | "Information"
    | "Warning"
    | "Critical";

  message: string;

}

/* =====================================================================
   Broadcast
===================================================================== */

export interface Broadcast {

  id: T.Identifier;

  audience: string[];

  notification: Notification;

}

/* =====================================================================
   Subscription
===================================================================== */

export interface Subscription {

  subscriber: Identity;

  topic: string;

  enabled: boolean;

}

/* =====================================================================
   Communication Preference
===================================================================== */

export interface CommunicationPreference {

  preferredChannels?: CommunicationChannel[];

  receiveEmail?: boolean;

  receiveSMS?: boolean;

  receivePush?: boolean;

  receiveWhatsApp?: boolean;

}

/* =====================================================================
   Delivery Status
===================================================================== */

export interface DeliveryStatus {

  sentAt?: T.Timestamp;

  deliveredAt?: T.Timestamp;

  readAt?: T.Timestamp;

  acknowledgedAt?: T.Timestamp;

  status:
    | "Pending"
    | "Sent"
    | "Delivered"
    | "Read"
    | "Acknowledged"
    | "Failed";

}

/* =====================================================================
   Escalation Rule
===================================================================== */

export interface EscalationRule {

  enabled: boolean;

  escalateAfterHours?: number;

  escalationRecipient?: Identity;

}

/* =====================================================================
   Communication Campaign
===================================================================== */

export interface CommunicationCampaign {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  startDate?: T.ISODate;

  endDate?: T.ISODate;

}

/* =====================================================================
   Enterprise Communication
===================================================================== */

export interface CommunicationEngagement {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  recipients?: Recipient[];

  channels?: CommunicationChannel[];

  notification?: Notification;

  alert?: Alert;

  broadcast?: Broadcast;

  campaign?: CommunicationCampaign;

  template?: CommunicationTemplate;

  subscriptions?: Subscription[];

  preferences?: CommunicationPreference[];

  delivery?: DeliveryStatus;

  escalation?: EscalationRule;

  lifecycle?: Lifecycle;

  metadata?: Metadata;

}