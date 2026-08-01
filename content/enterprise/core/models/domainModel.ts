/* =====================================================================
   Enterprise Domain Model (EDM)
   NICRG Enterprise Platform

   Description:
   Defines the standard contract for every enterprise domain
   (MEAL, Finance, HR, Procurement, CRM, Grants, Research, etc.)
===================================================================== */

import * as T from "../types";

import { Identity } from "./identity";
import { Metadata } from "./metadata";
import { Lifecycle } from "./lifecycle";
import { GovernanceAccess } from "./governanceAccess";
import { BusinessProcessWorkflow } from "./businessProcessWorkflow";
import { CommunicationEngagement } from "./communicationEngagement";
import { VersionChangeManagement } from "./versionChangeManagement";
import { EnterpriseEntity } from "./enterpriseEntity";

/* =====================================================================
   Enterprise Module
===================================================================== */

export interface EnterpriseModule {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

  enabled: boolean;

  version?: string;

}

/* =====================================================================
   Enterprise Service
===================================================================== */

export interface EnterpriseService {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

  endpoint?: T.Url;

}

/* =====================================================================
   Domain Capability
===================================================================== */

export interface DomainCapability {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

}

/* =====================================================================
   Domain Dependency
===================================================================== */

export interface DomainDependency {

  domainCode: T.Code;

  required: boolean;

}

/* =====================================================================
   Domain Integration
===================================================================== */

export interface DomainIntegration {

  integrationName: string;

  provider?: string;

  endpoint?: T.Url;

}

/* =====================================================================
   Enterprise Domain
===================================================================== */

export interface EnterpriseDomain {

  id: T.Identifier;

  code: T.Code;

  name: string;

  description?: string;

  owner?: Identity;

  modules?: EnterpriseModule[];

  services?: EnterpriseService[];

  capabilities?: DomainCapability[];

  dependencies?: DomainDependency[];

  integrations?: DomainIntegration[];

  entities?: EnterpriseEntity[];

  governance?: GovernanceAccess;

  workflow?: BusinessProcessWorkflow;

  communication?: CommunicationEngagement;

  versionManagement?: VersionChangeManagement;

  lifecycle?: Lifecycle;

  metadata?: Metadata;

}

/* =====================================================================
   Enterprise Domain Registry
===================================================================== */

export interface EnterpriseDomainRegistry {

  domains: EnterpriseDomain[];

}