/* =====================================================================
   Project Service
===================================================================== */

import type { Project } from "./project.model";

import { ProjectValidator } from "./project.validator";

export class ProjectService {

  create(project: Project): Project {

    const errors =

      ProjectValidator.validate(project);

    if (errors.length) {

      throw new Error(errors.join("\n"));

    }

    return project;

  }

  activate(project: Project): Project {

    return {

      ...project,

      status: "Active"

    };

  }

  complete(project: Project): Project {

    return {

      ...project,

      status: "Completed"

    };

  }

}