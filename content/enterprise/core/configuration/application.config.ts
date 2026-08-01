/* =====================================================================
   Application Configuration
   NICRG Enterprise Platform

   Description:
   Platform-wide application configuration.
   These values are configurable and may vary by deployment
   environment or organizational needs.
===================================================================== */

export const APPLICATION_CONFIG = Object.freeze({

  platform: {

    name: "NICRG Enterprise Platform",

    shortName: "NICRG",

    version: "1.0.0"

  },

  localization: {

    defaultLocale: "en-US",

    defaultTimezone: "Africa/Lagos",

    defaultCurrency: "NGN"

  },

  pagination: {

    defaultPageSize: 25,

    maximumPageSize: 100

  },

  appearance: {

    defaultTheme: "system"

  },

  support: {

    email: "support@nicrg.org",

    website: "https://nicrg.org"

  }

});