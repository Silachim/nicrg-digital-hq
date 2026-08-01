/* =====================================================================
   Organization Analytics
   NICRG Enterprise Platform
===================================================================== */

import type { Organization } from "./organization.model";

export const OrganizationAnalytics = {

  isOperational(
    organization: Organization
  ): boolean {

    return organization.active;

  },

  completionPercentage(
    organization: Organization
  ): number {

    const fields = [

      organization.code,

      organization.name,

      organization.country,

      organization.email,

      organization.phone,

      organization.website,

      organization.address

    ];

    const completed = fields.filter(
      value =>
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
    ).length;

    return (completed / fields.length) * 100;

  },

  profileStatus(
    organization: Organization
  ): "Complete" | "Incomplete" {

    return this.completionPercentage(organization) >= 90

      ? "Complete"

      : "Incomplete";

  }

} as const;