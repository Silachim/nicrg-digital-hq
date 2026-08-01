/* =====================================================================
   Program Validator
===================================================================== */

import type { Program } from "./program.model";

export const ProgramValidator = {

  validate(program: Program): string[] {

    const errors: string[] = [];

    if (!program.organizationId.trim()) {

      errors.push("Organization is required.");

    }

    if (!program.code.trim()) {

      errors.push("Program code is required.");

    }

    if (!program.name.trim()) {

      errors.push("Program name is required.");

    }

    if (!program.country.trim()) {

      errors.push("Country is required.");

    }

    if (

      program.endDate &&

      program.endDate < program.startDate

    ) {

      errors.push(

        "End date cannot be earlier than start date."

      );

    }

    return errors;

  }

};