/* =====================================================================
   Logging Utilities
   NICRG Enterprise Platform
===================================================================== */

export const LoggingUtils = {

  info(message: string, context?: unknown): void {

    console.info(message, context);

  },

  warn(message: string, context?: unknown): void {

    console.warn(message, context);

  },

  error(message: string, context?: unknown): void {

    console.error(message, context);

  },

  debug(message: string, context?: unknown): void {

    console.debug(message, context);

  }

} as const;