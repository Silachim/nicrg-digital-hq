/* =====================================================================
   Target Service
===================================================================== */

import {

BaseCrudService

}

from "@/content/enterprise/core/services/BaseCrudService";

import type {

Target

}

from "./target.model";

import {

TargetValidator

}

from "./target.validator";

export class TargetService

extends BaseCrudService<Target>{

override create(

target:Target

):Target{

const errors=

TargetValidator.validate(

target

);

if(errors.length){

throw new Error(

errors.join("\n")

);

}

return super.create(target);

}

}