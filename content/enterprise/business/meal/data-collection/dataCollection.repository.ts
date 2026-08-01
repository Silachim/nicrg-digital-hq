/* =====================================================================
   Data Collection Repository
===================================================================== */

import type {

BaseRepository

}

from "@/content/enterprise/core/repositories/BaseRepository";

import type {

DataCollection

}

from "./dataCollection.model";

export interface DataCollectionRepository

extends BaseRepository<DataCollection>{

  findByIndicator(

    indicatorId: string

  ): Promise<DataCollection[]>;

  findByReportingPeriod(

    period: string,

    year: number

  ): Promise<DataCollection[]>;

}