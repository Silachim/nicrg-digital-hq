/* =====================================================================
   Logical Framework (LogFrame)
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface LogFrame extends BaseEntity {

  goal: string;

  outcome: string;

  outputs: string[];

  activities: string[];

  assumptions: string[];

  risks: string[];

}