/* =====================================================================
   Report Workflow
===================================================================== */

import type {

Report

}

from "./report.model";

export class ReportWorkflow{

    static publish(

        report: Report

    ): Report {

        return {

            ...report,

            status: "Published"

        };

    }

    static archive(

        report: Report

    ): Report {

        return {

            ...report,

            status: "Archived"

        };

    }

}