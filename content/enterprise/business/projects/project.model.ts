/* =====================================================================
   Project Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Project extends BaseEntity {

  organizationId: string;

  programId: string;

  code: string;

  name: string;

  description?: string;

  donorId?: string;

  managerId?: string;

  startDate: Date;

  endDate?: Date;

  budget?: number;

  status:

    | "Planning"
    | "Active"
    | "On Hold"
    | "Completed"
    | "Cancelled";

}