/* =====================================================================
   Attachment Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Attachment extends BaseEntity {

  entityType: string;

  entityId: string;

  fileName: string;

  originalFileName: string;

  mimeType: string;

  fileSize: number;

  storagePath: string;

  uploadedBy: string;

  uploadedAt: Date;

}