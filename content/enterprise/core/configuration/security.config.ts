/* =====================================================================
   Security Configuration
   NICRG Enterprise Platform
===================================================================== */

export const SECURITY_CONFIG = Object.freeze({

  authentication: {

    enableMFA: true,

    allowRememberMe: true,

    sessionTimeoutMinutes: 30,

    maximumLoginAttempts: 5,

    accountLockDurationMinutes: 15

  },

  passwordPolicy: {

    minimumLength: 8,

    requireUppercase: true,

    requireLowercase: true,

    requireNumber: true,

    requireSpecialCharacter: true

  },

  tokens: {

    accessTokenLifetimeMinutes: 60,

    refreshTokenLifetimeDays: 7

  },

  audit: {

    enableAuditLogging: true,

    logAuthenticationEvents: true,

    logAuthorizationEvents: true

  }

});