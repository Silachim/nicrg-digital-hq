/* =====================================================================
   Baseline Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {
  BaselineStatus,
  BaselineSource
} from "./baseline.types";

export interface Baseline extends BaseEntity {

  indicatorId: string;

  value: number;

  measurementDate: Date;

  source: BaselineSource;

  status: BaselineStatus;

  collectedBy?: string;

  approvedBy?: string;

  approvedAt?: Date;

  remarks?: string;

}