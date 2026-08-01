/* =====================================================================
   Indicator Workflow
   NICRG Enterprise Platform
===================================================================== */

import type { Indicator } from "./indicator.model";

export const IndicatorWorkflow = {

  activate(indicator: Indicator): Indicator {

    return {

      ...indicator,

      active: true

    };

  },

  deactivate(indicator: Indicator): Indicator {

    return {

      ...indicator,

      active: false

    };

  },

  updateProgress(

    indicator: Indicator,

    value: number

  ): Indicator {

    return {

      ...indicator,

      currentValue: value

    };

  }

} as const;