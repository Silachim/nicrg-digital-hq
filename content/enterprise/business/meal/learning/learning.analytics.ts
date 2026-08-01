/* =====================================================================
   Learning Analytics
===================================================================== */

import {

BaseAnalytics

}

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type {

Learning

}

from "./learning.model";

export class LearningAnalytics

extends BaseAnalytics<Learning>{

    published(

        learning: Learning[]

    ): number {

        return learning.filter(

            item =>

                item.status === "Published"

        ).length;

    }

    byCategory(

        learning: Learning[],

        category: string

    ): Learning[] {

        return learning.filter(

            item =>

                item.category === category

        );

    }

}