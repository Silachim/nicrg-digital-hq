import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type { Comment }

from "./comment.model";

export interface CommentRepository

extends BaseRepository<Comment> {

  findByEntity(

    entityType: string,

    entityId: string

  ): Promise<Comment[]>;

}