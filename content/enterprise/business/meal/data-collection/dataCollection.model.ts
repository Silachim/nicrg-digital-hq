/* =====================================================================
   Data Collection Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {
  CollectionStatus,
  CollectionMethod
} from "./dataCollection.types";

export interface DataCollection extends BaseEntity {

  indicatorId: string;

  reportingPeriod: string;

  reportingYear: number;

  collectionDate: Date;

  value: number;

  method: CollectionMethod;

  status: CollectionStatus;

  collectedBy: string;

  verifiedBy?: string;

  verifiedAt?: Date;

  location?: string;

  sourceDocument?: string;

  comments?: string;

}