/* =====================================================================
   Baseline Service
===================================================================== */

import type { Baseline } from "./baseline.model";

import { BaselineValidator } from "./baseline.validator";

export class BaselineService {

  create(

    baseline: Baseline

  ): Baseline {

    const errors =

      BaselineValidator.validate(baseline);

    if (errors.length) {

      throw new Error(errors.join("\n"));

    }

    return baseline;

  }

  verify(

    baseline: Baseline

  ): Baseline {

    return {

      ...baseline,

      verified: true

    };

  }

}