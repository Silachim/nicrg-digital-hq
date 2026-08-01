/* =====================================================================
   Formatting Utilities
   NICRG Enterprise Platform
===================================================================== */

export const FormattingUtils = {

  currency(
    value: number,
    currency = "NGN",
    locale = "en-NG"
  ): string {

    return new Intl.NumberFormat(locale, {

      style: "currency",

      currency

    }).format(value);

  },

  percentage(
    value: number,
    decimals = 2
  ): string {

    return `${value.toFixed(decimals)}%`;

  },

  number(
    value: number,
    locale = "en-NG"
  ): string {

    return new Intl.NumberFormat(locale).format(value);

  },

  title(value: string): string {

    return value
      .toLowerCase()
      .split(" ")
      .map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");

  },

  initials(value: string): string {

    return value
      .split(" ")
      .map(word => word.charAt(0).toUpperCase())
      .join("");

  }

} as const;