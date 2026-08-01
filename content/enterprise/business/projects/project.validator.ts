/* =====================================================================
   Project Validator
===================================================================== */

import type { Project } from "./project.model";

export const ProjectValidator = {

  validate(project: Project): string[] {

    const errors: string[] = [];

    if (!project.organizationId.trim()) {

      errors.push("Organization is required.");

    }

    if (!project.programId.trim()) {

      errors.push("Program is required.");

    }

    if (!project.code.trim()) {

      errors.push("Project code is required.");

    }

    if (!project.name.trim()) {

      errors.push("Project name is required.");

    }

    if (

      project.endDate &&

      project.endDate < project.startDate

    ) {

      errors.push(

        "Project end date cannot precede the start date."

      );

    }

    return errors;

  }

};