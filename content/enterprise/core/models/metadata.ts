/* =====================================================================
   Enterprise Metadata Model (EMM)
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Metadata Classification
===================================================================== */

export interface MetadataClassification {

  category?: string;

  subcategory?: string;

  type?: string;

  domain?: string;

  businessUnit?: string;

}

/* =====================================================================
   Metadata Ownership
===================================================================== */

export interface MetadataOwnership {

  ownerId?: T.OwnerId;

  departmentId?: T.DepartmentId;

  stewardId?: T.UserId;

}

/* =====================================================================
   Metadata Discovery
===================================================================== */

export interface MetadataDiscovery {

  keywords?: string[];

  tags?: string[];

  subjects?: string[];

  language?: string;

  searchable?: boolean;

}

/* =====================================================================
   Metadata Governance
===================================================================== */

export interface MetadataGovernance {

  confidentialityLevel?: string;

  retentionPolicy?: string;

  reviewFrequency?: string;

  version?: string;

  approvalStatus?: string;

}

/* =====================================================================
   AI Metadata
===================================================================== */

export interface AIMetadata {

  aiGenerated?: boolean;

  aiModel?: string;

  confidenceScore?: number;

  summary?: string;

  keywords?: string[];

  embeddingsAvailable?: boolean;

}

/* =====================================================================
   Technical Metadata
===================================================================== */

export interface TechnicalMetadata {

  sourceSystem?: string;

  externalReference?: string;

  checksum?: string;

  mimeType?: T.MimeType;

  fileExtension?: T.FileExtension;

  fileSize?: T.FileSize;

}

/* =====================================================================
   Enterprise Metadata
===================================================================== */

export interface Metadata {

  classification?: MetadataClassification;

  ownership?: MetadataOwnership;

  discovery?: MetadataDiscovery;

  governance?: MetadataGovernance;

  ai?: AIMetadata;

  technical?: TechnicalMetadata;

  custom?: T.UnknownMap;

}