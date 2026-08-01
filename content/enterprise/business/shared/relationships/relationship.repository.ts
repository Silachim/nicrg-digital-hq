/* =====================================================================
   Relationship Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Relationship

}

from "./relationship.model";

export interface RelationshipRepository

extends BaseRepository<Relationship>{

findBySource(

sourceId:string

):Promise<Relationship[]>;

findByTarget(

targetId:string

):Promise<Relationship[]>;

}