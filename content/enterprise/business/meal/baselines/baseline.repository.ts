/* =====================================================================
   Baseline Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Baseline

}

from "./baseline.model";

export interface BaselineRepository

extends BaseRepository<Baseline>{

  findByIndicator(

    indicatorId:string

  ):Promise<Baseline[]>;

}