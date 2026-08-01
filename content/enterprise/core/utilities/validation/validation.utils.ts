/* =====================================================================
   Validation Utilities
   NICRG Enterprise Platform
===================================================================== */

export const ValidationUtils = {

  isEmail(value: string): boolean {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  },

  isURL(value: string): boolean {

    try {

      new URL(value);

      return true;

    } catch {

      return false;

    }

  },

  isNumeric(value: string): boolean {

    return !Number.isNaN(Number(value));

  },

  isPositiveNumber(value: number): boolean {

    return value > 0;

  },

  isRequired(value: unknown): boolean {

    return value !== null &&
      value !== undefined &&
      value !== "";

  }

} as const;