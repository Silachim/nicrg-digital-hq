/* =====================================================================
   Data Collection Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type {
  DataCollection
} from "./dataCollection.model";

import {
  DataCollectionValidator
} from "./dataCollection.validator";

export class DataCollectionService

extends BaseCrudService<DataCollection>{

  override create(

    record: DataCollection

  ): DataCollection {

    const errors =

      DataCollectionValidator.validate(record);

    if (errors.length) {

      throw new Error(errors.join("\n"));

    }

    return super.create(record);

  }

}