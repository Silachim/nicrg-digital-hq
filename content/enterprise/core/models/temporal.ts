/* =====================================================================
   Enterprise Temporal Model (ETM)
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Date Range
===================================================================== */

export interface DateRange {

  startDate: T.ISODate;

  endDate: T.ISODate;

}

/* =====================================================================
   Date-Time Range
===================================================================== */

export interface DateTimeRange {

  start: T.ISODateTime;

  end: T.ISODateTime;

}

/* =====================================================================
   Time Range
===================================================================== */

export interface TimeRange {

  startTime: string;

  endTime: string;

  timeZone?: T.TimeZone;

}

/* =====================================================================
   Reporting Period
===================================================================== */

export interface ReportingPeriod {

  id?: T.Identifier;

  title: string;

  code?: T.Code;

  period: DateRange;

}

/* =====================================================================
   Fiscal Year
===================================================================== */

export interface FiscalYear {

  year: string;

  period: DateRange;

}

/* =====================================================================
   Fiscal Quarter
===================================================================== */

export interface FiscalQuarter {

  fiscalYear: string;

  quarter: "Q1" | "Q2" | "Q3" | "Q4";

  period: DateRange;

}

/* =====================================================================
   Academic Term
===================================================================== */

export interface AcademicTerm {

  academicYear: string;

  semester: string;

  period: DateRange;

}

/* =====================================================================
   Project Timeline
===================================================================== */

export interface ProjectTimeline {

  planning?: DateRange;

  implementation?: DateRange;

  monitoring?: DateRange;

  evaluation?: DateRange;

  closure?: DateRange;

}

/* =====================================================================
   Validity Period
===================================================================== */

export interface ValidityPeriod {

  effectiveFrom: T.ISODate;

  effectiveTo: T.ISODate;

}

/* =====================================================================
   Retention Period
===================================================================== */

export interface RetentionPeriod {

  retentionYears: number;

  retentionUntil: T.ISODate;

}

/* =====================================================================
   Review Schedule
===================================================================== */

export interface ReviewSchedule {

  reviewFrequency: string;

  nextReviewDate: T.ISODate;

  lastReviewDate?: T.ISODate;

}

/* =====================================================================
   Recurrence Pattern
===================================================================== */

export interface RecurrencePattern {

  frequency:

    | "Daily"

    | "Weekly"

    | "Monthly"

    | "Quarterly"

    | "Biannual"

    | "Annual"

    | "Custom";

  interval?: number;

  endDate?: T.ISODate;

}

/* =====================================================================
   Enterprise Temporal Context
===================================================================== */

export interface TemporalContext {

  reportingPeriod?: ReportingPeriod;

  fiscalYear?: FiscalYear;

  fiscalQuarter?: FiscalQuarter;

  projectTimeline?: ProjectTimeline;

  validity?: ValidityPeriod;

  retention?: RetentionPeriod;

  review?: ReviewSchedule;

  recurrence?: RecurrencePattern;

}