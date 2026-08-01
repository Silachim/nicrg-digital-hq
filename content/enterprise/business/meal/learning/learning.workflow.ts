/* =====================================================================
   Learning Workflow
===================================================================== */

import type {

Learning

}

from "./learning.model";

export class LearningWorkflow {

    static review(

        learning: Learning

    ): Learning {

        return {

            ...learning,

            status: "Reviewed"

        };

    }

    static publish(

        learning: Learning

    ): Learning {

        return {

            ...learning,

            status: "Published",

            publishedAt: new Date()

        };

    }

}