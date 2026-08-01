/* =====================================================================
   Target Analytics
===================================================================== */

import {

BaseAnalytics

}

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type {

Target

}

from "./target.model";

export class TargetAnalytics

extends BaseAnalytics<Target>{

latest(

targets:Target[]

):Target|null{

if(

targets.length===0

){

return null;

}

return [...targets]

.sort(

(a,b)=>

b.reportingYear-

a.reportingYear

)[0];

}

}