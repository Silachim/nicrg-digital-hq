/* =====================================================================
   Enterprise Relationship Model (ERM)
   NICRG Enterprise Platform

   Description:
   Standard relationship definitions shared across every enterprise
   domain.
===================================================================== */

import * as T from "../types";

import { Identity } from "./identity";
import { Metadata } from "./metadata";

/* =====================================================================
   Relationship Type
===================================================================== */

export interface RelationshipType {

  code: T.Code;

  name: string;

  description?: string;

}

/* =====================================================================
   Entity Reference
===================================================================== */

export interface EntityReference {

  id: T.Identifier;

  entityType: string;

  title?: string;

}

/* =====================================================================
   Relationship
===================================================================== */

export interface Relationship {

  id: T.Identifier;

  code?: T.Code;

  type: RelationshipType;

  source: EntityReference;

  target: EntityReference;

  bidirectional?: boolean;

  metadata?: Metadata;

}

/* =====================================================================
   Parent / Child
===================================================================== */

export interface ParentChildRelationship {

  parent: EntityReference;

  children: EntityReference[];

}

/* =====================================================================
   Dependency
===================================================================== */

export interface DependencyRelationship {

  dependent: EntityReference;

  dependsOn: EntityReference[];

}

/* =====================================================================
   Hierarchy
===================================================================== */

export interface HierarchyRelationship {

  root: EntityReference;

  descendants: EntityReference[];

}

/* =====================================================================
   Composition
===================================================================== */

export interface CompositionRelationship {

  whole: EntityReference;

  parts: EntityReference[];

}

/* =====================================================================
   Association
===================================================================== */

export interface AssociationRelationship {

  entities: EntityReference[];

}

/* =====================================================================
   Relationship Registry
===================================================================== */

export interface RelationshipRegistry {

  relationships: Relationship[];

}