/* =====================================================================
   Indicator Validator
===================================================================== */

import type {

Indicator

}

from "./indicator.model";

export const IndicatorValidator={

validate(

indicator:Indicator

):string[]{

const errors:string[]=[];

if(!indicator.organizationId){

errors.push("Organization is required.");

}

if(!indicator.programId){

errors.push("Program is required.");

}

if(!indicator.projectId){

errors.push("Project is required.");

}

if(!indicator.code){

errors.push("Indicator code is required.");

}

if(!indicator.name){

errors.push("Indicator name is required.");

}

if(!indicator.unitOfMeasure){

errors.push("Unit of measure is required.");

}

return errors;

}

};