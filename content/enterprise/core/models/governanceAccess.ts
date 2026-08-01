/* =====================================================================
   Enterprise Governance & Access Model (EGAM)
   NICRG Enterprise Platform

   Description:
   Enterprise governance, authorization, policy,
   delegated authority, access control, compliance,
   and security model.
===================================================================== */

import * as T from "../types";

import { Identity } from "./identity";

import { Lifecycle } from "./lifecycle";

import { Metadata } from "./metadata";

/* =====================================================================
   Role
===================================================================== */

export interface Role {

  id: T.RoleId;

  code: T.Code;

  name: string;

  description?: string;

}

/* =====================================================================
   Permission
===================================================================== */

export interface Permission {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

}

/* =====================================================================
   Policy
===================================================================== */

export interface Policy {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  version: string;

}

/* =====================================================================
   Delegated Authority
===================================================================== */

export interface DelegatedAuthority {

  delegatedBy?: Identity;

  delegatedTo?: Identity;

  effectiveFrom?: T.ISODate;

  effectiveTo?: T.ISODate;

  scope?: string[];

}

/* =====================================================================
   Access Review
===================================================================== */

export interface AccessReview {

  reviewer?: Identity;

  reviewDate?: T.Timestamp;

  outcome?:
    | "Approved"
    | "Revoked"
    | "Modified";

  comments?: string;

}

/* =====================================================================
   Authentication
===================================================================== */

export interface Authentication {

  authenticationMethod?:
    | "Password"
    | "SSO"
    | "MFA"
    | "OAuth"
    | "SAML";

  lastAuthenticatedAt?: T.Timestamp;

}

/* =====================================================================
   Authorization
===================================================================== */

export interface Authorization {

  roles?: Role[];

  permissions?: Permission[];

}

/* =====================================================================
   Segregation of Duties
===================================================================== */

export interface SegregationOfDuties {

  enabled: boolean;

  conflictingRoles?: string[];

}

/* =====================================================================
   Governance & Access
===================================================================== */

export interface GovernanceAccess {

  identity?: Identity;

  authorization?: Authorization;

  authentication?: Authentication;

  delegatedAuthority?: DelegatedAuthority;

  accessReviews?: AccessReview[];

  policies?: Policy[];

  segregationOfDuties?: SegregationOfDuties;

  lifecycle?: Lifecycle;

  metadata?: Metadata;

}