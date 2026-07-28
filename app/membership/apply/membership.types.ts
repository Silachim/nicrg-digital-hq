/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Membership Types
 * File: membership.types.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Defines the complete data model used by the
 * NICRG Membership Application Wizard.
 *
 * --------------------------------------------------------
 */

export type MembershipCategory =
  | "Student"
  | "Early Career Researcher"
  | "Professional Member"
  | "Research Fellow"
  | "Institutional Member"
  | "Government Partner"
  | "Corporate Partner"
  | "International Collaborator";

export interface PersonalInformation {
  title: string;
  gender: string;

  firstName: string;
  middleName: string;
  lastName: string;

  dateOfBirth: string;

  email: string;
  secondaryEmail: string;

  phone: string;
  alternativePhone: string;

  country: string;
  state: string;
  city: string;
  postalCode: string;
  address: string;

  photo: File | null;
}

export interface ProfessionalProfile {
  highestQualification: string;
  discipline: string;
  specialization: string;
  graduationYear: string;

  institution: string;
  faculty: string;
  department: string;
  researchCentre: string;

  currentPosition: string;
  employmentStatus: string;
  yearsExperience: string;
  professionalRank: string;

  biography: string;
}

export interface ResearchProfile {
  primaryResearchArea: string;
  secondaryResearchArea: string;

  researchAreas: string[];

  keywords: string[];

  sdgs: string[];

  methodologies: string;

  software: string;

  languages: string[];

  countriesOfResearchExperience: string[];
}

export interface ResearchOutputs {
  academicProfiles: {
    orcid: string;
    googleScholar: string;
    researchGate: string;
    scopus: string;
    webOfScience: string;
    website: string;
  };

  publications: {
    journalArticles: number;
    books: number;
    bookChapters: number;
    conferencePapers: number;
    policyBriefs: number;
    technicalReports: number;
  };

  grants: string;

  awards: string;

  professionalMemberships: string;

  editorialActivities: string;

  professionalService: string;

  additionalContributions: string;
}

export interface SupportingDocuments {
  cv: File | null;

  certificates: File[];

  identification: File | null;

  publications: File[];

  awards: File[];

  additionalDocuments: File[];

  additionalDescription: string;
}

export interface Declaration {
  informationAccurate: boolean;

  codeOfConduct: boolean;

  privacyConsent: boolean;

  membershipReviewConsent: boolean;

  electronicSignature: string;

  signatureDate: string;
}
export interface DynamicFields {
  /* Student */

  university: string;
  programme: string;
  levelOfStudy: string;
  expectedGraduationYear: string;
  academicSupervisor: string;

  /* Early Career Researcher */

  highestQualification: string;
  currentPosition: string;
  institution: string;
  researchArea: string;
  yearsOfResearchExperience: string;

  /* Professional Member */

  currentEmployer: string;
  professionalPosition: string;
  areaOfPractice: string;
  yearsOfProfessionalExperience: string;

  /* Institutional Member */

  organizationName: string;
  organizationType: string;
  representative: string;
  staffSize: string;

  /* International Member */

  country: string;

  /* Honorary Fellow */

  distinguishedContributions: string;
  professionalSummary: string;
}
export interface MembershipApplication {
  membershipCategory:
    | MembershipCategory
    | "";

  personalInformation: PersonalInformation;

  professionalProfile: ProfessionalProfile;

  researchProfile: ResearchProfile;

  dynamicFields: DynamicFields;

  researchOutputs: ResearchOutputs;

  documents: SupportingDocuments;

  declaration: Declaration;
}

export const emptyMembershipApplication: MembershipApplication =
  {
    membershipCategory: "",

    personalInformation: {
      title: "",
      gender: "",

      firstName: "",
      middleName: "",
      lastName: "",

      dateOfBirth: "",

      email: "",
      secondaryEmail: "",

      phone: "",
      alternativePhone: "",

      country: "",
      state: "",
      city: "",
      postalCode: "",
      address: "",

      photo: null,
    },

    professionalProfile: {
      highestQualification: "",
      discipline: "",
      specialization: "",
      graduationYear: "",

      institution: "",
      faculty: "",
      department: "",
      researchCentre: "",

      currentPosition: "",
      employmentStatus: "",
      yearsExperience: "",
      professionalRank: "",

      biography: "",
    },

    researchProfile: {
      primaryResearchArea: "",
      secondaryResearchArea: "",

      researchAreas: [],

      keywords: [],

      sdgs: [],

      methodologies: "",

      software: "",

      languages: [],

      countriesOfResearchExperience: [],
    },
dynamicFields: {
  /* Student */

  university: "",
  programme: "",
  levelOfStudy: "",
  expectedGraduationYear: "",
  academicSupervisor: "",

  /* Early Career Researcher */

  highestQualification: "",
  currentPosition: "",
  institution: "",
  researchArea: "",
  yearsOfResearchExperience: "",

  /* Professional Member */

  currentEmployer: "",
  professionalPosition: "",
  areaOfPractice: "",
  yearsOfProfessionalExperience: "",

  /* Institutional Member */

  organizationName: "",
  organizationType: "",
  representative: "",
  staffSize: "",

  /* International Member */

  country: "",

  /* Honorary Fellow */

  distinguishedContributions: "",
  professionalSummary: "",
},
    researchOutputs: {
      academicProfiles: {
        orcid: "",
        googleScholar: "",
        researchGate: "",
        scopus: "",
        webOfScience: "",
        website: "",
      },

      publications: {
        journalArticles: 0,
        books: 0,
        bookChapters: 0,
        conferencePapers: 0,
        policyBriefs: 0,
        technicalReports: 0,
      },

      grants: "",

      awards: "",

      professionalMemberships: "",

      editorialActivities: "",

      professionalService: "",

      additionalContributions: "",
    },

    documents: {
      cv: null,

      certificates: [],

      identification: null,

      publications: [],

      awards: [],

      additionalDocuments: [],

      additionalDescription: "",
    },

    declaration: {
      informationAccurate: false,

      codeOfConduct: false,

      privacyConsent: false,

      membershipReviewConsent: false,

      electronicSignature: "",

      signatureDate: "",
    },
    
  };
  