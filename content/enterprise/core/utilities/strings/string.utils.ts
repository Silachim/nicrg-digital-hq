/* =====================================================================
   String Utilities
   NICRG Enterprise Platform
===================================================================== */

export const StringUtils = {

  isEmpty(value?: string | null): boolean {

    return !value || value.trim().length === 0;

  },

  isNotEmpty(value?: string | null): boolean {

    return !this.isEmpty(value);

  },

  capitalize(value: string): string {

    if (!value) return "";

    return value.charAt(0).toUpperCase() + value.slice(1);

  },

  titleCase(value: string): string {

    return value
      .toLowerCase()
      .split(" ")
      .map(word => this.capitalize(word))
      .join(" ");

  },

  truncate(value: string, length = 100): string {

    if (value.length <= length) {

      return value;

    }

    return value.substring(0, length) + "...";

  },

  slugify(value: string): string {

    return value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

  }

} as const;