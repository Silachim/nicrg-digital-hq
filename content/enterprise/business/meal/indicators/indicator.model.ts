/* =====================================================================
   Indicator Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {

IndicatorCategory,

IndicatorFrequency,

IndicatorStatus

}

from "./indicator.types";

export interface Indicator extends BaseEntity{

    organizationId:string;

    programId:string;

    projectId:string;

    code:string;

    name:string;

    description?:string;

    category:IndicatorCategory;

    unitOfMeasure:string;

    frequency:IndicatorFrequency;

    status:IndicatorStatus;

    responsiblePersonId?:string;

    disaggregation?:string[];

}