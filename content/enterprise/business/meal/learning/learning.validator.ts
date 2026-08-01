/* =====================================================================
   Learning Validator
===================================================================== */

import type { Learning } from "./learning.model";

export const LearningValidator = {

    validate(

        learning: Learning

    ): string[] {

        const errors: string[] = [];

        if (!learning.organizationId) {

            errors.push("Organization is required.");

        }

        if (!learning.title) {

            errors.push("Learning title is required.");

        }

        if (!learning.summary) {

            errors.push("Learning summary is required.");

        }

        return errors;

    }

};