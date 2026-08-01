import type { BaseEntity }

from "@/content/enterprise/core/models/baseEntity";

export interface Tag extends BaseEntity {

  name: string;

  color?: string;

  description?: string;

}