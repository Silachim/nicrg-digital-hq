import type { BaseEntity }

from "@/content/enterprise/core/models/baseEntity";

export interface Comment extends BaseEntity {

  entityType: string;

  entityId: string;

  authorId: string;

  message: string;

  parentCommentId?: string;

  createdAt: Date;

  editedAt?: Date;

}