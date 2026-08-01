/* =====================================================================
   Evaluation Analytics
===================================================================== */

import { BaseAnalytics }

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type { Evaluation }

from "./evaluation.model";

export class EvaluationAnalytics

extends BaseAnalytics<Evaluation>{

    completed(

        evaluations: Evaluation[]

    ): number {

        return evaluations.filter(

            evaluation =>

                evaluation.status === "Completed"

        ).length;

    }

}