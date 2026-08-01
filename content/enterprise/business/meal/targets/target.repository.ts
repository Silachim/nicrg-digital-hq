/* =====================================================================
   Target Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Target

}

from "./target.model";

export interface TargetRepository

extends BaseRepository<Target>{

findByIndicator(

indicatorId:string

):Promise<Target[]>;

findByYear(

year:number

):Promise<Target[]>;

}