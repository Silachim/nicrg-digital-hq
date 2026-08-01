/* =====================================================================
   Program Workflow
===================================================================== */

import type { Program } from "./program.model";

export const ProgramWorkflow = {

  activate(program: Program): Program {

    return {

      ...program,

      status: "Active"

    };

  },

  suspend(program: Program): Program {

    return {

      ...program,

      status: "Suspended"

    };

  },

  complete(program: Program): Program {

    return {

      ...program,

      status: "Completed"

    };

  },

  cancel(program: Program): Program {

    return {

      ...program,

      status: "Cancelled"

    };

  }

} as const;