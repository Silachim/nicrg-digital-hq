/* =====================================================================
   Program Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Program extends BaseEntity {

  organizationId: string;

  code: string;

  name: string;

  description?: string;

  strategicObjective?: string;

  donor?: string;

  startDate: Date;

  endDate?: Date;

  country: string;

  stateOrProvince?: string;

  budget?: number;

  status:

    | "Planned"
    | "Active"
    | "Completed"
    | "Suspended"
    | "Cancelled";

}