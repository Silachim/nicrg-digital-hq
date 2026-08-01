/* =====================================================================
   Organization Service
===================================================================== */

import type { Organization } from "./organization.model";

import { OrganizationValidator } from "./organization.validator";

export class OrganizationService {

  create(

    organization: Organization

  ): Organization {

    const errors =

      OrganizationValidator.validate(

        organization

      );

    if (errors.length) {

      throw new Error(

        errors.join("\n")

      );

    }

    return organization;

  }

  activate(

    organization: Organization

  ): Organization {

    return {

      ...organization,

      active: true

    };

  }

  deactivate(

    organization: Organization

  ): Organization {

    return {

      ...organization,

      active: false

    };

  }

}