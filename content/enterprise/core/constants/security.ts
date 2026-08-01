/* =====================================================================
   Security Constants
   NICRG Enterprise Platform
===================================================================== */

export const SECURITY = Object.freeze({

  DEFAULT_SESSION_TIMEOUT_MINUTES: 30,

  MAX_LOGIN_ATTEMPTS: 5,

  ACCOUNT_LOCK_DURATION_MINUTES: 15,

  ACCESS_TOKEN_EXPIRY_MINUTES: 60,

  REFRESH_TOKEN_EXPIRY_DAYS: 7,

  PASSWORD_RESET_EXPIRY_MINUTES: 30,

  MFA_CODE_EXPIRY_MINUTES: 5,

  API_KEY_PREFIX: "nicrg_",

  DEFAULT_HASH_ALGORITHM: "SHA-256"

});