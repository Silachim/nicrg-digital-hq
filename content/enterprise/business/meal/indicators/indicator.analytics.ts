/* =====================================================================
   Indicator Analytics
===================================================================== */

import { BaseAnalytics }

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type { Indicator }

from "./indicator.model";

export class IndicatorAnalytics

extends BaseAnalytics<Indicator>{

    activeIndicators(

        indicators: Indicator[]

    ): Indicator[] {

        return indicators.filter(

            indicator =>

                indicator.status === "Active"

        );

    }

    byCategory(

        indicators: Indicator[],

        category: string

    ): Indicator[] {

        return indicators.filter(

            indicator =>

                indicator.category === category

        );

    }

}