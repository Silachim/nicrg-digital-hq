/* =====================================================================
   Enterprise Utilities
   NICRG Enterprise Platform

   Description:
   Central registry and export point for all shared enterprise
   utilities.
===================================================================== */

/* ---------------------------------------------------------------------
   Barrel Exports
--------------------------------------------------------------------- */

export * from "./strings/string.utils";

export * from "./date/date.utils";

export * from "./objects/object.utils";

export * from "./validation/validation.utils";

export * from "./files/file.utils";

export * from "./numbers/number.utils";

export * from "./formatting/formatting.utils";

export * from "./async/async.utils";

export * from "./logging/logging.utils";

/* ---------------------------------------------------------------------
   Imports
--------------------------------------------------------------------- */

import { StringUtils } from "./strings/string.utils";

import { DateUtils } from "./date/date.utils";

import { ObjectUtils } from "./objects/object.utils";

import { ValidationUtils } from "./validation/validation.utils";

import { FileUtils } from "./files/file.utils";

import { NumberUtils } from "./numbers/number.utils";

import { FormattingUtils } from "./formatting/formatting.utils";

import { AsyncUtils } from "./async/async.utils";

import { LoggingUtils } from "./logging/logging.utils";

/* ---------------------------------------------------------------------
   Enterprise Utility Registry
--------------------------------------------------------------------- */

export const Utils = Object.freeze({

  String: StringUtils,

  Date: DateUtils,

  Object: ObjectUtils,

  Validation: ValidationUtils,

  File: FileUtils,

  Number: NumberUtils,

  Formatting: FormattingUtils,

  Async: AsyncUtils,

  Logging: LoggingUtils

});