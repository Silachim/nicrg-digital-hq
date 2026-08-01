/* =====================================================================
   Report Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

Report

}

from "./report.model";

export interface ReportRepository

extends BaseRepository<Report>{

    findByProject(

        projectId: string

    ): Promise<Report[]>;

    findByYear(

        year: number

    ): Promise<Report[]>;

}