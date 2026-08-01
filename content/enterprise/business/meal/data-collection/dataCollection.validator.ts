/* =====================================================================
   Data Collection Validator
===================================================================== */

import type {
  DataCollection
} from "./dataCollection.model";

export const DataCollectionValidator = {

  validate(
    record: DataCollection
  ): string[] {

    const errors: string[] = [];

    if (!record.indicatorId) {

      errors.push("Indicator is required.");

    }

    if (!record.collectedBy) {

      errors.push("Collector is required.");

    }

    if (record.value === undefined || record.value === null) {

      errors.push("Collected value is required.");

    }

    return errors;

  }

};