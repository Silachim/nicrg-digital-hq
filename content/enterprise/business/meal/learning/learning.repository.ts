/* =====================================================================
   Learning Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Learning

}

from "./learning.model";

export interface LearningRepository

extends BaseRepository<Learning>{

    findByProject(

        projectId: string

    ): Promise<Learning[]>;

    findPublished(

    ): Promise<Learning[]>;

}