/* =====================================================================
   Indicator Repository
===================================================================== */

import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type { Indicator }

from "./indicator.model";

export interface IndicatorRepository

extends BaseRepository<Indicator>{

    findByProject(

        projectId: string

    ): Promise<Indicator[]>;

    findByCategory(

        category: string

    ): Promise<Indicator[]>;

}