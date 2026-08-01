/* =====================================================================
   Baseline Validator
===================================================================== */

import type { Baseline } from "./baseline.model";

export const BaselineValidator = {

  validate(baseline: Baseline): string[] {

    const errors: string[] = [];

    if (!baseline.indicatorId.trim()) {

      errors.push("Indicator is required.");

    }

    if (baseline.value < 0) {

      errors.push("Baseline value cannot be negative.");

    }

    if (!baseline.collectionDate) {

      errors.push("Collection date is required.");

    }

    return errors;

  }

};