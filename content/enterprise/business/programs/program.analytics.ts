/* =====================================================================
   Program Analytics
   NICRG Enterprise Platform
===================================================================== */

import type { Program } from "./program.model";

export const ProgramAnalytics = {

  durationInDays(program: Program): number {

    if (!program.endDate) {

      return 0;

    }

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    return Math.ceil(

      (program.endDate.getTime() - program.startDate.getTime()) /

      millisecondsPerDay

    );

  },

  isActive(program: Program): boolean {

    return program.status === "Active";

  },

  budgetUtilization(

    allocated: number,

    spent: number

  ): number {

    if (allocated <= 0) {

      return 0;

    }

    return (spent / allocated) * 100;

  }

} as const;