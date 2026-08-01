/* =====================================================================
   Organization Model
   NICRG Enterprise Platform
===================================================================== */

import type { BaseEntity } from "@/content/enterprise/core/models/baseEntity";

export interface Organization extends BaseEntity {

  code: string;

  name: string;

  legalName?: string;

  registrationNumber?: string;

  taxIdentificationNumber?: string;

  organizationType:

    | "NGO"
    | "Government"
    | "Private"
    | "Academic"
    | "Faith-Based"
    | "Development Partner"
    | "Other";

  sector?: string;

  country: string;

  stateOrProvince?: string;

  city?: string;

  address?: string;

  email?: string;

  phone?: string;

  website?: string;

  logoUrl?: string;

  active: boolean;

}