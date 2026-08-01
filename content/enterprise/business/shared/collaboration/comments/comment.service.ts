import type { Comment }

from "./comment.model";

export class CommentService {

  create(

    comment: Comment

  ): Comment {

    return comment;

  }

  edit(

    comment: Comment,

    message: string

  ): Comment {

    return {

      ...comment,

      message,

      editedAt: new Date()

    };

  }

}