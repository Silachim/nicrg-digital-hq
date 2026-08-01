import type { BaseRepository }

from "@/content/enterprise/core/repositories/BaseRepository";

import type { Tag }

from "./tag.model";

export interface TagRepository

extends BaseRepository<Tag> {

  findByName(

    name: string

  ): Promise<Tag | null>;

}