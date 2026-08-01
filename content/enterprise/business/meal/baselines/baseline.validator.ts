/* =====================================================================
   Baseline Validator
===================================================================== */

import type { Baseline } from "./baseline.model";

export const BaselineValidator = {

  validate(

    baseline: Baseline

  ): string[] {

    const errors: string[] = [];

    if (!baseline.indicatorId.trim()) {

      errors.push("Indicator is required.");

    }

    if (

      baseline.value === undefined ||

      baseline.value === null

    ) {

      errors.push("Baseline value is required.");

    }

    if (!baseline.measurementDate) {

      errors.push("Measurement date is required.");

    }

    return errors;

  }

};