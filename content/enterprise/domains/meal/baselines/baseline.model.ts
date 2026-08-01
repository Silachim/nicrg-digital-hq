/* =====================================================================
   Baseline Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Baseline extends BaseEntity {

  indicatorId: string;

  value: number;

  collectionDate: Date;

  methodology?: string;

  source?: string;

  verified: boolean;

}