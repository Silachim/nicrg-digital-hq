/* =====================================================================
   Indicator Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Indicator extends BaseEntity {

  code: string;

  name: string;

  description?: string;

  unitOfMeasure: string;

  baseline?: number;

  target?: number;

  currentValue?: number;

  frequency: string;

  dataSource?: string;

  active: boolean;

}