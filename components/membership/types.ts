/* ======================================================
   MEMBERSHIP APPLICATION
====================================================== */

export type MembershipApplicationProps = {
  badge: string;

  title: string;

  description: string;

  status: string;

  processingTime: string;

  requirements: string[];

  primaryButton: string;

  primaryHref: string;

  secondaryButton?: string;

  secondaryHref?: string;
};
export type MembershipOption = {
  title: string;
  description: string;
  benefits: string[];

  badge?: string;
  annualFee?: string;
  href?: string;
};

export type MembershipGroup = {
  title: string;
  description: string;
  options: MembershipOption[];
};

export type MembershipCategoriesProps = {
  badge: string;
  title: string;
  description: string;
  groups: MembershipGroup[];
};

export type MembershipIcon =
  | "network"
  | "book"
  | "award"
  | "lightbulb"
  | "landmark"
  | "file";

export type Benefit = {
  title: string;
  description: string;
  icon?: MembershipIcon;
};

export type MembershipBenefitsProps = {
  badge: string;
  title: string;
  description: string;
  introduction?: string;
  benefits: Benefit[];
};

export type MembershipJourneyStep = {
  step: number;
  title: string;
  description: string;
};

export type MembershipJourneyProps = {
  badge: string;
  title: string;
  description: string;
  steps: MembershipJourneyStep[];
};

export type MembershipHeroProps = {
  badge: string;
  title: string;
  description: string;
  primaryButton?: {
    label: string;
    href: string;
  };
  secondaryButton?: {
    label: string;
    href: string;
  };
};

export type MembershipOverviewProps = {
  badge: string;
  title: string;
  description: string;
};

export type MembershipPrincipleProps = {
  badge: string;
  title: string;
  description: string;
};
/* --------------------------------------------------------
 * Membership Section Divider
 * ------------------------------------------------------ */

export type MembershipSectionDividerProps = {
  badge?: string;
  title?: string;
  description?: string;
  className?: string;
};