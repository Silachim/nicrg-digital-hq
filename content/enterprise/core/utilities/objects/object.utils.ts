/* =====================================================================
   Object Utilities
===================================================================== */

export const ObjectUtils = {

  isEmpty(value: object): boolean {

    return Object.keys(value).length === 0;

  },

  clone<T>(value: T): T {

    return structuredClone(value);

  },

  freeze<T>(value: T): Readonly<T> {

    return Object.freeze(value);

  },

  hasProperty<T extends object>(
    object: T,
    property: keyof T
  ): boolean {

    return property in object;

  },

  merge<T extends object>(
    target: T,
    source: Partial<T>
  ): T {

    return {

      ...target,

      ...source

    };

  }

} as const;