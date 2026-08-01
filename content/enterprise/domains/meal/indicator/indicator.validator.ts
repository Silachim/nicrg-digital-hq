/* =====================================================================
   Indicator Validator
===================================================================== */

import type { Indicator } from "../models/indicator.model";

export const IndicatorValidator = {

  validate(indicator: Indicator): string[] {

    const errors: string[] = [];

    if (!indicator.code.trim()) {

      errors.push("Indicator code is required.");

    }

    if (!indicator.name.trim()) {

      errors.push("Indicator name is required.");

    }

    if (!indicator.unitOfMeasure.trim()) {

      errors.push("Unit of measure is required.");

    }

    if (

      indicator.target !== undefined &&

      indicator.baseline !== undefined &&

      indicator.target < indicator.baseline

    ) {

      errors.push(

        "Target cannot be less than baseline."

      );

    }

    return errors;

  }

};