/* =====================================================================
   Evaluation Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Evaluation

}

from "./evaluation.model";

export interface EvaluationRepository

extends BaseRepository<Evaluation>{

    findByProject(

        projectId: string

    ): Promise<Evaluation[]>;

}