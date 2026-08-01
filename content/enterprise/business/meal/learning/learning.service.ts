/* =====================================================================
   Learning Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type { Learning }

from "./learning.model";

import {

LearningValidator

}

from "./learning.validator";

export class LearningService

extends BaseCrudService<Learning>{

    override create(

        learning: Learning

    ): Learning {

        const errors =

            LearningValidator.validate(

                learning

            );

        if (errors.length) {

            throw new Error(

                errors.join("\n")

            );

        }

        return super.create(

            learning

        );

    }

}