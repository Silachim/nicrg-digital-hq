/* =====================================================================
   Enterprise Registry Model (ERM)
   NICRG Enterprise Platform

   Description:
   Central discovery registry for enterprise domains, modules,
   services, entities, workflows and integrations.
===================================================================== */

import * as T from "../types";

import { EnterpriseDomain } from "./domainModel";
import { EnterpriseEntity } from "./enterpriseEntity";
import { BusinessProcessWorkflow } from "./businessProcessWorkflow";

/* =====================================================================
   Registered Module
===================================================================== */

export interface RegisteredModule {

  id: T.Identifier;

  code: T.Code;

  name: string;

  version?: string;

  enabled: boolean;

}

/* =====================================================================
   Registered Service
===================================================================== */

export interface RegisteredService {

  id: T.Identifier;

  code: T.Code;

  name: string;

  endpoint?: T.Url;

}

/* =====================================================================
   Registered Integration
===================================================================== */

export interface RegisteredIntegration {

  id: T.Identifier;

  code: T.Code;

  provider?: string;

  endpoint?: T.Url;

}

/* =====================================================================
   Enterprise Registry
===================================================================== */

export interface EnterpriseRegistry {

  platformName: string;

  version: string;

  domains: EnterpriseDomain[];

  modules: RegisteredModule[];

  services: RegisteredService[];

  entities: EnterpriseEntity[];

  workflows: BusinessProcessWorkflow[];

  integrations: RegisteredIntegration[];

}