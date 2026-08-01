/* =====================================================================
   Activity Service
   NICRG Enterprise Platform
===================================================================== */

import type { Activity } from "./activity.model";

import { ActivityValidator } from "./activity.validator";

export class ActivityService {

  create(activity: Activity): Activity {

    const errors = ActivityValidator.validate(activity);

    if (errors.length > 0) {

      throw new Error(errors.join("\n"));

    }

    return activity;

  }

  updateProgress(

    activity: Activity,

    progress: number

  ): Activity {

    return {

      ...activity,

      progress

    };

  }

  assign(

    activity: Activity,

    assignedTo: string

  ): Activity {

    return {

      ...activity,

      assignedTo

    };

  }

}