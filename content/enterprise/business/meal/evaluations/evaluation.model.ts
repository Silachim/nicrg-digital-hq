/* =====================================================================
   Evaluation Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {
    EvaluationStatus,
    EvaluationType
} from "./evaluation.types";

export interface Evaluation extends BaseEntity {

    organizationId: string;

    programId?: string;

    projectId?: string;

    title: string;

    type: EvaluationType;

    status: EvaluationStatus;

    startDate: Date;

    endDate: Date;

    leadEvaluator: string;

    methodology?: string;

    objectives?: string[];

    recommendations?: string[];

    managementResponse?: string;

}