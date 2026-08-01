/* =====================================================================
   Workflow Configuration
   NICRG Enterprise Platform
===================================================================== */

export const WORKFLOW_CONFIG = Object.freeze({

  automation: {

    enabled: true,

    autoAssignment: true,

    autoEscalation: true

  },

  approvals: {

    defaultApprovalLevels: 1,

    allowParallelApprovals: true,

    requireFinalApproval: true

  },

  escalation: {

    enabled: true,

    escalationAfterHours: 48

  },

  notifications: {

    notifyApprovers: true,

    notifyRequester: true

  }

});