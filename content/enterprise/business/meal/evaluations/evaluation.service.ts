/* =====================================================================
   Evaluation Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type { Evaluation }

from "./evaluation.model";

import { EvaluationValidator }

from "./evaluation.validator";

export class EvaluationService

extends BaseCrudService<Evaluation>{

    override create(

        evaluation: Evaluation

    ): Evaluation {

        const errors =

            EvaluationValidator.validate(evaluation);

        if (errors.length) {

            throw new Error(errors.join("\n"));

        }

        return super.create(evaluation);

    }

}