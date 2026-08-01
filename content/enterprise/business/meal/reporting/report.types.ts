/* =====================================================================
   Report Types
===================================================================== */

export type ReportType =

    | "Indicator"
    | "Performance"
    | "KPI"
    | "Donor"
    | "Executive"
    | "Custom";

export type ReportFormat =

    | "PDF"
    | "Excel"
    | "CSV"
    | "Word";

export type ReportStatus =

    | "Draft"
    | "Generated"
    | "Published"
    | "Archived";