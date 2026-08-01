/* =====================================================================
   Indicator Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type { Indicator }

from "./indicator.model";

import { IndicatorValidator }

from "./indicator.validator";

export class IndicatorService

extends BaseCrudService<Indicator>{

    override create(

        indicator: Indicator

    ): Indicator {

        const errors =

            IndicatorValidator.validate(indicator);

        if (errors.length > 0) {

            throw new Error(errors.join("\n"));

        }

        return super.create(indicator);

    }

    activate(

        indicator: Indicator

    ): Indicator {

        return {

            ...indicator,

            status: "Active"

        };

    }

    archive(

        indicator: Indicator

    ): Indicator {

        return {

            ...indicator,

            status: "Archived"

        };

    }

}