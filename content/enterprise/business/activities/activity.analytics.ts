/* =====================================================================
   Activity Analytics
===================================================================== */

import type { Activity } from "./activity.model";

export const ActivityAnalytics = {

  isCompleted(

    activity: Activity

  ): boolean {

    return activity.status === "Completed";

  },

  isOverdue(

    activity: Activity

  ): boolean {

    if (

      activity.status === "Completed"

    ) {

      return false;

    }

    return new Date() >

      activity.plannedEndDate;

  },

  completionRate(

    activities: Activity[]

  ): number {

    if (activities.length === 0) {

      return 0;

    }

    const completed =

      activities.filter(

        activity =>

          activity.status === "Completed"

      ).length;

    return (

      completed /

      activities.length

    ) * 100;

  }

} as const;