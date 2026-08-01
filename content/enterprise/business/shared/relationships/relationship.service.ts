/* =====================================================================
   Relationship Service
===================================================================== */

import type {

Relationship

}

from "./relationship.model";

import {

RelationshipValidator

}

from "./relationship.validator";

export class RelationshipService{

create(

relationship:Relationship

):Relationship{

const errors=

RelationshipValidator.validate(

relationship

);

if(errors.length){

throw new Error(

errors.join("\n")

);

}

return relationship;

}

activate(

relationship:Relationship

):Relationship{

return{

...relationship,

active:true

};

}

deactivate(

relationship:Relationship

):Relationship{

return{

...relationship,

active:false

};

}

}