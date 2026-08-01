/* =====================================================================
   Activity Validator
===================================================================== */

import type { Activity } from "./activity.model";

export const ActivityValidator = {

  validate(activity: Activity): string[] {

    const errors: string[] = [];

    if (!activity.organizationId.trim()) {

      errors.push("Organization is required.");

    }

    if (!activity.programId.trim()) {

      errors.push("Program is required.");

    }

    if (!activity.projectId.trim()) {

      errors.push("Project is required.");

    }

    if (!activity.code.trim()) {

      errors.push("Activity code is required.");

    }

    if (!activity.name.trim()) {

      errors.push("Activity name is required.");

    }

    if (

      activity.progress < 0 ||

      activity.progress > 100

    ) {

      errors.push(

        "Progress must be between 0 and 100."

      );

    }

    if (

      activity.plannedEndDate <

      activity.plannedStartDate

    ) {

      errors.push(

        "Planned end date cannot precede planned start date."

      );

    }

    return errors;

  }

};