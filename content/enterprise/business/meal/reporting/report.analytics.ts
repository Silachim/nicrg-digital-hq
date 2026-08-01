/* =====================================================================
   Report Analytics
===================================================================== */

import {

BaseAnalytics

}

from "@/content/enterprise/core/analytics/BaseAnalytics";

import type {

Report

}

from "./report.model";

export class ReportAnalytics

extends BaseAnalytics<Report>{

    generated(

        reports: Report[]

    ): number {

        return reports.filter(

            report =>

                report.status === "Generated"

        ).length;

    }

    published(

        reports: Report[]

    ): number {

        return reports.filter(

            report =>

                report.status === "Published"

        ).length;

    }

}