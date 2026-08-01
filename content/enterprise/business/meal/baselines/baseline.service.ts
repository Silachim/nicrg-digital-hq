/* =====================================================================
   Baseline Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type { Baseline }

from "./baseline.model";

import {

BaselineValidator

}

from "./baseline.validator";

export class BaselineService

extends BaseCrudService<Baseline>{

  override create(

    baseline: Baseline

  ): Baseline {

    const errors =

      BaselineValidator.validate(

        baseline

      );

    if(errors.length){

      throw new Error(

        errors.join("\n")

      );

    }

    return super.create(

      baseline

    );

  }

}