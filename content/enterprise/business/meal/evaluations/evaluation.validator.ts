/* =====================================================================
   Evaluation Validator
===================================================================== */

import type { Evaluation } from "./evaluation.model";

export const EvaluationValidator = {

    validate(
        evaluation: Evaluation
    ): string[] {

        const errors: string[] = [];

        if (!evaluation.organizationId) {

            errors.push("Organization is required.");

        }

        if (!evaluation.title) {

            errors.push("Evaluation title is required.");

        }

        if (!evaluation.leadEvaluator) {

            errors.push("Lead evaluator is required.");

        }

        if (evaluation.endDate < evaluation.startDate) {

            errors.push("End date cannot precede start date.");

        }

        return errors;

    }

};