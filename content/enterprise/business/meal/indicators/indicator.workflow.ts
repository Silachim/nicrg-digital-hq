/* =====================================================================
   Indicator Workflow
===================================================================== */

import type { Indicator }

from "./indicator.model";

export class IndicatorWorkflow{

    static activate(

        indicator: Indicator

    ): Indicator {

        return {

            ...indicator,

            status: "Active"

        };

    }

    static archive(

        indicator: Indicator

    ): Indicator {

        return {

            ...indicator,

            status: "Archived"

        };

    }

}