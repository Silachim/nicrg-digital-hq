/* =====================================================================
   Project Analytics
   NICRG Enterprise Platform
===================================================================== */

import type { Project } from "./project.model";

export const ProjectAnalytics = {

  durationInDays(project: Project): number {

    if (!project.endDate) {

      return 0;

    }

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    return Math.ceil(

      (project.endDate.getTime() - project.startDate.getTime()) /

      millisecondsPerDay

    );

  },

  budgetVariance(

    allocated: number,

    spent: number

  ): number {

    return allocated - spent;

  },

  budgetUtilization(

    allocated: number,

    spent: number

  ): number {

    if (allocated <= 0) {

      return 0;

    }

    return (spent / allocated) * 100;

  },

  isActive(project: Project): boolean {

    return project.status === "Active";

  }

} as const;