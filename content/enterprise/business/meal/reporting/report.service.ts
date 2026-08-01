/* =====================================================================
   Report Service
===================================================================== */

import { BaseCrudService }

from "@/content/enterprise/core/services/BaseCrudService";

import type { Report }

from "./report.model";

import {

ReportValidator

}

from "./report.validator";

export class ReportService

extends BaseCrudService<Report>{

    override create(

        report: Report

    ): Report {

        const errors =

            ReportValidator.validate(report);

        if (errors.length) {

            throw new Error(errors.join("\n"));

        }

        return super.create(report);

    }

}