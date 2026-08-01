/* =====================================================================
   Indicator Service
===================================================================== */

import type { Indicator } from "../models/indicator.model";

import { IndicatorValidator } from "./indicator.validator";

export class IndicatorService {

  create(indicator: Indicator): Indicator {

    const errors = IndicatorValidator.validate(indicator);

    if (errors.length > 0) {

      throw new Error(errors.join("\n"));

    }

    return indicator;

  }

  progress(indicator: Indicator): number {

    if (!indicator.target || indicator.target === 0) {

      return 0;

    }

    return (

      (indicator.currentValue ?? 0)

      /

      indicator.target

    ) * 100;

  }

}