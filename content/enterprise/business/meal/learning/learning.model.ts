/* =====================================================================
   Knowledge & Learning Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {
    LearningCategory,
    LearningStatus,
    LearningSource
} from "./learning.types";

export interface Learning extends BaseEntity {

    organizationId: string;

    programId?: string;

    projectId?: string;

    evaluationId?: string;

    title: string;

    summary: string;

    category: LearningCategory;

    source: LearningSource;

    status: LearningStatus;

    recommendations: string[];

    actionItems?: string[];

    ownerId?: string;

    publishedAt?: Date;

}