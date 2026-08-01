/* =====================================================================
   Relationship Workflow
===================================================================== */

import type {

Relationship

}

from "./relationship.model";

export class RelationshipWorkflow{

static enable(

relationship:Relationship

):Relationship{

return{

...relationship,

active:true

};

}

static disable(

relationship:Relationship

):Relationship{

return{

...relationship,

active:false

};

}

}