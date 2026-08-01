/* =====================================================================
   Project Workflow
===================================================================== */

import type { Project } from "./project.model";

export const ProjectWorkflow = {

  activate(project: Project): Project {

    return {

      ...project,

      status: "Active"

    };

  },

  hold(project: Project): Project {

    return {

      ...project,

      status: "On Hold"

    };

  },

  complete(project: Project): Project {

    return {

      ...project,

      status: "Completed"

    };

  },

  cancel(project: Project): Project {

    return {

      ...project,

      status: "Cancelled"

    };

  }

} as const;