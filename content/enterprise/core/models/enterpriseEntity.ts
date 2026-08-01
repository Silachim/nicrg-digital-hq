/* =====================================================================
   Enterprise Entity Model (EEM)
   NICRG Enterprise Platform

   Description:
   The universal aggregate root for every enterprise object.
===================================================================== */

import * as T from "../types";

import { Metadata } from "./metadata";
import { Lifecycle } from "./lifecycle";
import { Identity } from "./identity";
import { Location } from "./location";
import { Resource } from "./resource";
import { GovernanceAccess } from "./governanceAccess";
import { ActivityAuditEventRecord } from "./activityAuditEvent";
import { BusinessProcessWorkflow } from "./businessProcessWorkflow";
import { CommunicationEngagement } from "./communicationEngagement";
import { VersionChangeManagement } from "./versionChangeManagement";
import { TemporalContext } from "./temporal";

/* =====================================================================
   Core Entity
===================================================================== */

export interface CoreEntity {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  identity?: Identity;

  temporal?: TemporalContext;

  location?: Location;

}

/* =====================================================================
   Managed Entity
===================================================================== */

export interface ManagedEntity {

  lifecycle?: Lifecycle;

  metadata?: Metadata;

  resources?: Resource[];

  versionManagement?: VersionChangeManagement;

}

/* =====================================================================
   Governed Entity
===================================================================== */

export interface GovernedEntity {

  governance?: GovernanceAccess;

  workflow?: BusinessProcessWorkflow;

  activity?: ActivityAuditEventRecord;

}

/* =====================================================================
   Intelligent Entity
===================================================================== */

export interface IntelligentEntity {

  communication?: CommunicationEngagement;

  analyticsEnabled?: boolean;

  aiEnabled?: boolean;

  searchable?: boolean;

  indexable?: boolean;

}

/* =====================================================================
   Enterprise Entity
===================================================================== */

export interface EnterpriseEntity
  extends
    CoreEntity,
    ManagedEntity,
    GovernedEntity,
    IntelligentEntity {

}