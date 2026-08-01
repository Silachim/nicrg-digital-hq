/* =====================================================================
   Number Utilities
===================================================================== */

export const NumberUtils = {

  round(value: number, decimals = 2): number {

    return Number(value.toFixed(decimals));

  },

  clamp(
    value: number,
    minimum: number,
    maximum: number
  ): number {

    return Math.min(

      Math.max(value, minimum),

      maximum

    );

  },

  percentage(
    value: number,
    total: number
  ): number {

    if (total === 0) {

      return 0;

    }

    return (value / total) * 100;

  },

  randomInteger(
    minimum: number,
    maximum: number
  ): number {

    return Math.floor(

      Math.random() * (maximum - minimum + 1)

    ) + minimum;

  }

} as const;