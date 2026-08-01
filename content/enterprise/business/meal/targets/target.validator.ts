/* =====================================================================
   Target Validator
===================================================================== */

import type {

Target

}

from "./target.model";

export const TargetValidator={

validate(

target:Target

):string[]{

const errors:string[]=[];

if(!target.indicatorId){

errors.push("Indicator is required.");

}

if(target.value===undefined){

errors.push("Target value is required.");

}

if(

target.endDate<

target.startDate

){

errors.push(

"End date cannot precede start date."

);

}

return errors;

}

};