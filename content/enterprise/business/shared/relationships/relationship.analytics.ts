/* =====================================================================
   Relationship Analytics
===================================================================== */

import type {

Relationship

}

from "./relationship.model";

export class RelationshipAnalytics{

static count(

relationships:Relationship[]

):number{

return relationships.length;

}

static incoming(

relationships:Relationship[],

id:string

):Relationship[]{

return relationships.filter(

r=>r.targetId===id

);

}

static outgoing(

relationships:Relationship[],

id:string

):Relationship[]{

return relationships.filter(

r=>r.sourceId===id

);

}

}