/* =====================================================================
   Storage Configuration
   NICRG Enterprise Platform
===================================================================== */

export const STORAGE_CONFIG = Object.freeze({

  provider: "default",

  uploads: {

    directory: "/uploads",

    maximumFileSizeMB: 20,

    enableVersioning: true,

    retainDeletedFiles: false

  },

  backups: {

    enabled: true,

    automatic: true

  },

  security: {

    encryptFiles: true,

    virusScanning: true

  }

});