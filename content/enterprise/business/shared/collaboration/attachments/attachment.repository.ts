import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type { Attachment }

from "./attachment.model";

export interface AttachmentRepository

extends BaseRepository<Attachment> {

  findByEntity(

    entityType: string,

    entityId: string

  ): Promise<Attachment[]>;

}