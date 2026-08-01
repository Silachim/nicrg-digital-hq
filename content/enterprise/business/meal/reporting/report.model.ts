/* =====================================================================
   Report Model
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

import type {
    ReportFormat,
    ReportStatus,
    ReportType
} from "./report.types";

export interface Report extends BaseEntity {

    organizationId: string;

    programId?: string;

    projectId?: string;

    title: string;

    description?: string;

    type: ReportType;

    format: ReportFormat;

    reportingPeriod: string;

    reportingYear: number;

    generatedBy: string;

    generatedAt: Date;

    status: ReportStatus;

    fileLocation?: string;

}