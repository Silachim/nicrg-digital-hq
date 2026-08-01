/* =====================================================================
   Approval Repository
===================================================================== */

import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type { Approval }

from "./approval.model";

export interface ApprovalRepository

extends BaseRepository<Approval> {

    findPending(

        userId: string

    ): Promise<Approval[]>;

}