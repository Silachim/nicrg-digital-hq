/* =====================================================================
   Enterprise Identity Model (EIM)
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Person Reference
===================================================================== */

export interface PersonReference {

  id: T.UserId;

  employeeNumber?: string;

  firstName: string;

  middleName?: string;

  lastName: string;

  displayName: string;

  email?: T.EmailAddress;

}

/* =====================================================================
   Organization Reference
===================================================================== */

export interface OrganizationReference {

  id: T.Identifier;

  code: T.Code;

  name: string;

  acronym?: string;

}

/* =====================================================================
   Department Reference
===================================================================== */

export interface DepartmentReference {

  id: T.DepartmentId;

  code: T.Code;

  name: string;

}

/* =====================================================================
   Team Reference
===================================================================== */

export interface TeamReference {

  id: T.Identifier;

  code: T.Code;

  name: string;

}

/* =====================================================================
   Role Reference
===================================================================== */

export interface RoleReference {

  id: T.RoleId;

  code: T.Code;

  name: string;

}

/* =====================================================================
   Position Reference
===================================================================== */

export interface PositionReference {

  id: T.Identifier;

  code: T.Code;

  title: string;

}

/* =====================================================================
   Ownership
===================================================================== */

export interface Ownership {

  owner?: PersonReference;

  department?: DepartmentReference;

  organization?: OrganizationReference;

  team?: TeamReference;

}

/* =====================================================================
   Enterprise Identity
===================================================================== */

export interface Identity {

  person?: PersonReference;

  organization?: OrganizationReference;

  department?: DepartmentReference;

  team?: TeamReference;

  role?: RoleReference;

  position?: PositionReference;

}