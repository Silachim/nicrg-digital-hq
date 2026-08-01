/* =====================================================================
   Enterprise Base Entity Interfaces
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Identity
===================================================================== */

export interface Identifiable {

  id: T.UUID;

}

export interface Coded {

  code: T.Code;

}

export interface Named {

  title: string;

}

export interface Described {

  description: string;

}

/* =====================================================================
   Ownership
===================================================================== */

export interface Owned {

  owner: T.OwnerId;

}

export interface DepartmentOwned {

  departmentId: T.DepartmentId;

}

/* =====================================================================
   Enterprise Context
===================================================================== */

export interface EnterpriseScoped {

  enterpriseId: T.Identifier;

}

export interface ProgrammeScoped {

  programmeId?: T.ProgrammeId;

}

export interface ProjectScoped {

  projectId?: T.ProjectId;

}

export interface GrantScoped {

  grantId?: T.GrantId;

}

/* =====================================================================
   Lifecycle
===================================================================== */

export interface Timestamped {

  createdAt: T.Timestamp;

  updatedAt: T.Timestamp;

}

export interface CreatedBy {

  createdBy: T.UserId;

}

export interface UpdatedBy {

  updatedBy: T.UserId;

}

export interface Versioned {

  version: string;

}

export interface LifecycleManaged {

  status: string;

}

/* =====================================================================
   Audit
===================================================================== */

export interface Auditable {

  auditTrailEnabled: boolean;

}

export interface SoftDelete {

  deleted: boolean;

  deletedAt?: T.Timestamp;

}

export interface Archivable {

  archived: boolean;

  archivedAt?: T.Timestamp;

}

/* =====================================================================
   Governance
===================================================================== */

export interface Governed {

  reviewFrequency?: string;

  reportingPeriod?: string;

  financialYear?: string;

}

export interface Classified {

  confidentialityLevel?: string;

}

/* =====================================================================
   Analytics
===================================================================== */

export interface AnalyticsEnabled {

  analyticsEnabled: boolean;

}

export interface AIEnabled {

  aiEnabled: boolean;

}

/* =====================================================================
   Metadata
===================================================================== */

export interface Tagged {

  tags?: string[];

}

export interface Commented {

  comments?: string;

}

/* =====================================================================
   Security
===================================================================== */

export interface PermissionControlled {

  permissions?: string[];

}

export interface RoleControlled {

  roles?: string[];

}

/* =====================================================================
   Enterprise Base Entity
===================================================================== */

export interface BaseEntity
  extends
    Identifiable,
    Coded,
    Named,
    Described,
    EnterpriseScoped,
    Timestamped,
    CreatedBy,
    UpdatedBy,
    Versioned,
    LifecycleManaged,
    Auditable {

}

/* =====================================================================
   Rich Enterprise Entity
===================================================================== */

export interface EnterpriseEntity
  extends
    BaseEntity,
    Owned,
    DepartmentOwned,
    Governed,
    Tagged,
    Commented,
    AnalyticsEnabled,
    AIEnabled,
    PermissionControlled,
    RoleControlled,
    SoftDelete,
    Archivable {

}