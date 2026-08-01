/* =====================================================================
   Date Utilities
===================================================================== */

export const DateUtils = {

  now(): Date {

    return new Date();

  },

  today(): string {

    return new Date().toISOString().split("T")[0];

  },

  currentYear(): number {

    return new Date().getFullYear();

  },

  addDays(date: Date, days: number): Date {

    const result = new Date(date);

    result.setDate(result.getDate() + days);

    return result;

  },

  isPast(date: Date): boolean {

    return date.getTime() < Date.now();

  },

  isFuture(date: Date): boolean {

    return date.getTime() > Date.now();

  }

} as const;