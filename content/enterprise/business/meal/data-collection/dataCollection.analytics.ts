/* =====================================================================
   Data Collection Analytics
===================================================================== */

import { BaseAnalytics }

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type {
  DataCollection
} from "./dataCollection.model";

export class DataCollectionAnalytics

extends BaseAnalytics<DataCollection>{

  totalValue(

    records: DataCollection[]

  ): number {

    return records.reduce(

      (sum, record) => sum + record.value,

      0

    );

  }

  averageValue(

    records: DataCollection[]

  ): number {

    return this.average(

      records.map(

        record => record.value

      )

    );

  }

}