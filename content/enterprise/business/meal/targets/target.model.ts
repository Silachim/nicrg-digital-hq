/* =====================================================================
   Target Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {

TargetStatus,

TargetPeriod

}

from "./target.types";

export interface Target extends BaseEntity{

    indicatorId:string;

    reportingPeriod:TargetPeriod;

    reportingYear:number;

    value:number;

    startDate:Date;

    endDate:Date;

    status:TargetStatus;

    revision:number;

    approvedBy?:string;

    approvedAt?:Date;

    remarks?:string;

}