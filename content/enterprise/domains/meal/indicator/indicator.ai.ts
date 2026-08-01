/* =====================================================================
   Indicator AI
   NICRG Enterprise Platform
===================================================================== */

import type { Indicator } from "./indicator.model";

import { IndicatorAnalytics } from "./indicator.analytics";

export const IndicatorAI = {

  summarize(indicator: Indicator): string {

    const achievement = IndicatorAnalytics.achievementRate(indicator);

    return `Indicator "${indicator.name}" has achieved ${achievement.toFixed(
      1
    )}% of its target.`;

  },

  recommend(indicator: Indicator): string[] {

    const recommendations: string[] = [];

    const achievement =
      IndicatorAnalytics.achievementRate(indicator);

    if (achievement < 50) {

      recommendations.push(

        "Review implementation activities."

      );

      recommendations.push(

        "Investigate barriers affecting progress."

      );

    }

    if (achievement >= 50 && achievement < 80) {

      recommendations.push(

        "Continue monitoring progress closely."

      );

    }

    if (achievement >= 80) {

      recommendations.push(

        "Maintain current implementation strategy."

      );

    }

    return recommendations;

  }

} as const;