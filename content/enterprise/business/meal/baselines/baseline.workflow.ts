/* =====================================================================
   Baseline Workflow
===================================================================== */

import type {

Baseline

}

from "./baseline.model";

export class BaselineWorkflow{

  static verify(

    baseline: Baseline

  ): Baseline{

    return{

      ...baseline,

      status:"Verified"

    };

  }

  static approve(

    baseline: Baseline,

    approver:string

  ): Baseline{

    return{

      ...baseline,

      status:"Approved",

      approvedBy:approver,

      approvedAt:new Date()

    };

  }

}