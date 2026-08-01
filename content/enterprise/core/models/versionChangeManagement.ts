/* =====================================================================
   Enterprise Version & Change Management Model (EVCMM)
   NICRG Enterprise Platform

   Description:
   Enterprise model for semantic versioning, revisions,
   releases, change requests, migrations, compatibility,
   rollback, deprecation, and change governance.
===================================================================== */

import * as T from "../types";

import { Identity } from "./identity";
import { Lifecycle } from "./lifecycle";
import { Metadata } from "./metadata";
import { TemporalContext } from "./temporal";

/* =====================================================================
   Semantic Version
===================================================================== */

export interface SemanticVersion {

  major: number;

  minor: number;

  patch: number;

  label?: string;

}

/* =====================================================================
   Revision
===================================================================== */

export interface Revision {

  revisionNumber: number;

  revisedAt: T.Timestamp;

  revisedBy?: Identity;

  summary?: string;

}

/* =====================================================================
   Change Request
===================================================================== */

export interface ChangeRequest {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  requestedBy?: Identity;

  requestedAt?: T.Timestamp;

  status?:
    | "Draft"
    | "Submitted"
    | "Approved"
    | "Rejected"
    | "Implemented";

}

/* =====================================================================
   Release
===================================================================== */

export interface Release {

  version: SemanticVersion;

  releasedAt?: T.Timestamp;

  releasedBy?: Identity;

  releaseNotes?: string;

}

/* =====================================================================
   Migration
===================================================================== */

export interface Migration {

  fromVersion?: string;

  toVersion?: string;

  migratedAt?: T.Timestamp;

  migrationScript?: string;

}

/* =====================================================================
   Rollback
===================================================================== */

export interface Rollback {

  supported: boolean;

  rollbackVersion?: string;

  rollbackProcedure?: string;

}

/* =====================================================================
   Compatibility
===================================================================== */

export interface Compatibility {

  minimumSupportedVersion?: string;

  maximumSupportedVersion?: string;

  backwardCompatible?: boolean;

}

/* =====================================================================
   Deprecation
===================================================================== */

export interface Deprecation {

  deprecated: boolean;

  deprecatedAt?: T.Timestamp;

  replacement?: string;

}

/* =====================================================================
   Enterprise Version & Change Management
===================================================================== */

export interface VersionChangeManagement {

  semanticVersion: SemanticVersion;

  revisions?: Revision[];

  changeRequests?: ChangeRequest[];

  currentRelease?: Release;

  migration?: Migration;

  rollback?: Rollback;

  compatibility?: Compatibility;

  deprecation?: Deprecation;

  temporal?: TemporalContext;

  lifecycle?: Lifecycle;

  metadata?: Metadata;

}