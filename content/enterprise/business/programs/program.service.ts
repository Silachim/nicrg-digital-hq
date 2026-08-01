/* =====================================================================
   Program Service
===================================================================== */

import type { Program } from "./program.model";

import { ProgramValidator } from "./program.validator";

export class ProgramService {

  create(program: Program): Program {

    const errors =

      ProgramValidator.validate(program);

    if (errors.length) {

      throw new Error(errors.join("\n"));

    }

    return program;

  }

  activate(program: Program): Program {

    return {

      ...program,

      status: "Active"

    };

  }

  complete(program: Program): Program {

    return {

      ...program,

      status: "Completed"

    };

  }

}