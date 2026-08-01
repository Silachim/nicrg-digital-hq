/* =====================================================================
   Activity Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type { ActivityStatus, ActivityPriority } from "./activity.types";

export interface Activity extends BaseEntity {

  organizationId: string;

  programId: string;

  projectId: string;

  code: string;

  name: string;

  description?: string;

  assignedTo?: string;

  location?: string;

  plannedStartDate: Date;

  plannedEndDate: Date;

  actualStartDate?: Date;

  actualEndDate?: Date;

  progress: number;

  priority: ActivityPriority;

  status: ActivityStatus;

}