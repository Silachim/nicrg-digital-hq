/* =====================================================================
   Target Workflow
===================================================================== */

import type {

Target

}

from "./target.model";

export class TargetWorkflow{

static approve(

target:Target,

approver:string

):Target{

return{

...target,

status:"Approved",

approvedBy:approver,

approvedAt:new Date()

};

}

}