/* =====================================================================
   Validation Constants
   NICRG Enterprise Platform
===================================================================== */

export const VALIDATION = Object.freeze({

  TEXT: {

    MIN_LENGTH: 1,

    MAX_LENGTH: 255,

    LONG_TEXT_MAX_LENGTH: 5000

  },

  PASSWORD: {

    MIN_LENGTH: 8,

    MAX_LENGTH: 128

  },

  EMAIL: {

    MAX_LENGTH: 320

  },

  PHONE: {

    MIN_LENGTH: 7,

    MAX_LENGTH: 20

  },

  URL: {

    MAX_LENGTH: 2048

  },

  PAGINATION: {

    MIN_PAGE_SIZE: 1,

    MAX_PAGE_SIZE: 100

  }

});