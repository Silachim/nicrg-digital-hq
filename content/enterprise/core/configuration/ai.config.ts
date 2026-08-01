/* =====================================================================
   AI Configuration
   NICRG Enterprise Platform
===================================================================== */

export const AI_CONFIG = Object.freeze({

  general: {

    enabled: true,

    enableRecommendations: true,

    enableSummarization: true,

    enablePredictions: true

  },

  confidence: {

    minimumConfidence: 0.75,

    highConfidence: 0.90

  },

  requests: {

    timeoutSeconds: 60,

    retryAttempts: 2

  },

  responses: {

    maximumRecommendations: 10,

    maximumSummaryLength: 500

  }

});