/* =====================================================================
   API Constants
===================================================================== */

export const API = Object.freeze({

  VERSION: "v1",

  DEFAULT_TIMEOUT: 30000,

  RETRY_ATTEMPTS: 3,

  RETRY_DELAY: 1000,

  DEFAULT_PAGE: 1,

  DEFAULT_PAGE_SIZE: 25,

  MAX_PAGE_SIZE: 100,

  CACHE_DURATION: 300,

  BULK_OPERATION_LIMIT: 1000,

  DEFAULT_HEADERS: {

    "Content-Type": "application/json",

    Accept: "application/json"

  }

});