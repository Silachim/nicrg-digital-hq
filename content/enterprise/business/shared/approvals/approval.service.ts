/* =====================================================================
   Approval Service
===================================================================== */

import type { Approval } from "./approval.model";

export class ApprovalService {

    submit(

        approval: Approval

    ): Approval {

        return approval;

    }

    approve(

        approval: Approval

    ): Approval {

        return {

            ...approval,

            status: "Approved",

            decision: "Approve",

            decidedAt: new Date()

        };

    }

    reject(

        approval: Approval,

        comments?: string

    ): Approval {

        return {

            ...approval,

            status: "Rejected",

            decision: "Reject",

            comments,

            decidedAt: new Date()

        };

    }

}