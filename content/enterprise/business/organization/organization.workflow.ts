/* =====================================================================
   Organization Workflow
===================================================================== */

import type { Organization } from "./organization.model";

export const OrganizationWorkflow = {

  activate(
    organization: Organization
  ): Organization {

    return {

      ...organization,

      active: true

    };

  },

  suspend(
    organization: Organization
  ): Organization {

    return {

      ...organization,

      active: false

    };

  },

  rename(
    organization: Organization,
    name: string
  ): Organization {

    return {

      ...organization,

      name

    };

  }

} as const;