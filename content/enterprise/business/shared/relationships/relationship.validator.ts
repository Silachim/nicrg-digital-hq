/* =====================================================================
   Relationship Validator
===================================================================== */

import type {

Relationship

}

from "./relationship.model";

export const RelationshipValidator={

validate(

relationship:Relationship

):string[]{

const errors:string[]=[];

if(!relationship.sourceId){

errors.push("Source entity is required.");

}

if(!relationship.targetId){

errors.push("Target entity is required.");

}

if(

relationship.sourceId===

relationship.targetId &&

relationship.sourceType===

relationship.targetType

){

errors.push(

"An entity cannot relate to itself."

);

}

return errors;

}

};