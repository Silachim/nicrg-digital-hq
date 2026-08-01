/* =====================================================================
   Enterprise Relationship Model
===================================================================== */

import type { BaseEntity }

from "@/content/enterprise/core/models/baseEntity";

import type {

RelationshipType,

RelationshipDirection

}

from "./relationship.types";

export interface Relationship extends BaseEntity{

    sourceType:string;

    sourceId:string;

    targetType:string;

    targetId:string;

    relationship:RelationshipType;

    direction:RelationshipDirection;

    active:boolean;

    remarks?:string;

}