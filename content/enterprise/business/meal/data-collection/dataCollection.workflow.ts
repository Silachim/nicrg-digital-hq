/* =====================================================================
   Data Collection Workflow
===================================================================== */

import type {
  DataCollection
} from "./dataCollection.model";

export class DataCollectionWorkflow {

  static verify(

    record: DataCollection,

    verifier: string

  ): DataCollection {

    return {

      ...record,

      status: "Verified",

      verifiedBy: verifier,

      verifiedAt: new Date()

    };

  }

  static approve(

    record: DataCollection

  ): DataCollection {

    return {

      ...record,

      status: "Approved"

    };

  }

}