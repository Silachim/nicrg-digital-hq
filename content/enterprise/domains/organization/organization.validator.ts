/* =====================================================================
   Organization Validator
===================================================================== */

import type { Organization } from "./organization.model";

export const OrganizationValidator = {

  validate(

    organization: Organization

  ): string[] {

    const errors: string[] = [];

    if (!organization.code.trim()) {

      errors.push("Organization code is required.");

    }

    if (!organization.name.trim()) {

      errors.push("Organization name is required.");

    }

    if (!organization.country.trim()) {

      errors.push("Country is required.");

    }

    return errors;

  }

};