/* =====================================================================
   Evaluation Workflow
===================================================================== */

import type { Evaluation }

from "./evaluation.model";

export class EvaluationWorkflow {

    static complete(

        evaluation: Evaluation

    ): Evaluation {

        return {

            ...evaluation,

            status: "Completed"

        };

    }

    static approve(

        evaluation: Evaluation

    ): Evaluation {

        return {

            ...evaluation,

            status: "Approved"

        };

    }

}