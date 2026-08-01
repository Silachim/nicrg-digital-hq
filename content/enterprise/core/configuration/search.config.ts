/* =====================================================================
   Search Configuration
   NICRG Enterprise Platform
===================================================================== */

export const SEARCH_CONFIG = Object.freeze({

  globalSearch: {

    enabled: true,

    maximumResults: 100,

    enableFuzzySearch: true,

    minimumSearchLength: 2

  },

  indexing: {

    autoIndex: true,

    indexAttachments: true

  },

  ranking: {

    prioritizeExactMatches: true,

    enableRelevanceScoring: true

  }

});