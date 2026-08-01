/* =====================================================================
   Enterprise Lifecycle Model (ELCM)
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Lifecycle Status
===================================================================== */

export interface LifecycleStatus {

  code: string;

  name: string;

  description?: string;

  category?: string;

}

/* =====================================================================
   Lifecycle Transition
===================================================================== */

export interface LifecycleTransition {

  from: string;

  to: string;

  transitionDate: T.Timestamp;

  performedBy?: T.UserId;

  reason?: string;

  notes?: string;

}

/* =====================================================================
   Activation Information
===================================================================== */

export interface Activation {

  active: boolean;

  activatedAt?: T.Timestamp;

  activatedBy?: T.UserId;

}

/* =====================================================================
   Archival Information
===================================================================== */

export interface Archival {

  archived: boolean;

  archivedAt?: T.Timestamp;

  archivedBy?: T.UserId;

  reason?: string;

}

/* =====================================================================
   Deletion Information
===================================================================== */

export interface Deletion {

  deleted: boolean;

  deletedAt?: T.Timestamp;

  deletedBy?: T.UserId;

  reason?: string;

}

/* =====================================================================
   Enterprise Lifecycle
===================================================================== */

export interface Lifecycle {

  currentStatus: LifecycleStatus;

  previousStatus?: LifecycleStatus;

  transitions?: LifecycleTransition[];

  activation?: Activation;

  archival?: Archival;

  deletion?: Deletion;

}