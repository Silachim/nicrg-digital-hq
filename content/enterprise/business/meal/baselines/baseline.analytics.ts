/* =====================================================================
   Baseline Analytics
===================================================================== */

import {

BaseAnalytics

}

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type {

Baseline

}

from "./baseline.model";

export class BaselineAnalytics

extends BaseAnalytics<Baseline>{

  latest(

    baselines: Baseline[]

  ): Baseline | null {

    if(

      baselines.length===0

    ){

      return null;

    }

    return [...baselines]

      .sort(

        (a,b)=>

        b.measurementDate.getTime()

        -

        a.measurementDate.getTime()

      )[0];

  }

}