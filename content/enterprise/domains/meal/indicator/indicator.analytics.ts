/* =====================================================================
   Indicator Analytics
===================================================================== */

import type { Indicator } from "../models/indicator.model";

export const IndicatorAnalytics = {

  achievementRate(

    indicator: Indicator

  ): number {

    if (!indicator.target) {

      return 0;

    }

    return (

      (indicator.currentValue ?? 0)

      /

      indicator.target

    ) * 100;

  },

  isOnTrack(

    indicator: Indicator

  ): boolean {

    return this.achievementRate(indicator) >= 80;

  }

};