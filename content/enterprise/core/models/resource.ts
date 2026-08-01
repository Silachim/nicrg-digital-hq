/* =====================================================================
   Enterprise Resource Model (ERM)
   NICRG Enterprise Platform

   Description:
   Universal digital resource abstraction for files, documents,
   cloud objects, URLs, media, AI outputs, datasets, and evidence.
===================================================================== */

import * as T from "../types";
import { Metadata } from "./metadata";
import { Lifecycle } from "./lifecycle";
import { Identity } from "./identity";

/* =====================================================================
   Resource Type
===================================================================== */

export interface ResourceType {

  code: string;

  name: string;

  category:
    | "Document"
    | "Image"
    | "Video"
    | "Audio"
    | "Dataset"
    | "Archive"
    | "Presentation"
    | "Spreadsheet"
    | "URL"
    | "CloudObject"
    | "Report"
    | "Evidence"
    | "AIOutput"
    | "Other";

}

/* =====================================================================
   Resource Version
===================================================================== */

export interface ResourceVersion {

  version: string;

  createdAt: T.Timestamp;

  createdBy?: T.UserId;

  changeSummary?: string;

}

/* =====================================================================
   Storage Information
===================================================================== */

export interface ResourceStorage {

  provider?: string;

  bucket?: string;

  container?: string;

  path?: T.FilePath;

  url?: T.Url;

  checksum?: string;

}

/* =====================================================================
   File Information
===================================================================== */

export interface FileInformation {

  fileName?: T.FileName;

  extension?: T.FileExtension;

  mimeType?: T.MimeType;

  size?: T.FileSize;

}

/* =====================================================================
   Access Information
===================================================================== */

export interface ResourceAccess {

  public: boolean;

  downloadAllowed: boolean;

  expiresAt?: T.Timestamp;

  accessUrl?: T.Url;

}

/* =====================================================================
   AI Information
===================================================================== */

export interface AIResourceInformation {

  aiGenerated?: boolean;

  model?: string;

  promptReference?: string;

  confidenceScore?: number;

  summary?: string;

}

/* =====================================================================
   Enterprise Resource
===================================================================== */

export interface Resource {

  id: T.Identifier;

  code: T.Code;

  title: string;

  description?: string;

  type: ResourceType;

  storage?: ResourceStorage;

  file?: FileInformation;

  access?: ResourceAccess;

  metadata?: Metadata;

  lifecycle?: Lifecycle;

  owner?: Identity;

  ai?: AIResourceInformation;

  tags?: string[];

}