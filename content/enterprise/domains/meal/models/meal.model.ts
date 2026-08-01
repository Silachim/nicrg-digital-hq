/* =====================================================================
   MEAL Domain Model
   Monitoring, Evaluation, Accountability and Learning
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Meal extends BaseEntity {

  code: string;

  title: string;

  description?: string;

  strategicObjective?: string;

  theoryOfChange?: string;

  resultFramework?: string;

  active: boolean;

}