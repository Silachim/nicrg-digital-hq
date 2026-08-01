/* =====================================================================
   Activity Workflow
===================================================================== */

import type { Activity } from "./activity.model";

export const ActivityWorkflow = {

  start(

    activity: Activity

  ): Activity {

    return {

      ...activity,

      status: "In Progress",

      actualStartDate: new Date()

    };

  },

  complete(

    activity: Activity

  ): Activity {

    return {

      ...activity,

      status: "Completed",

      progress: 100,

      actualEndDate: new Date()

    };

  },

  hold(

    activity: Activity

  ): Activity {

    return {

      ...activity,

      status: "On Hold"

    };

  },

  cancel(

    activity: Activity

  ): Activity {

    return {

      ...activity,

      status: "Cancelled"

    };

  }

} as const;