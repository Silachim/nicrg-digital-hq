/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Membership Hero
 * --------------------------------------------------------
 */

import Hero from "@/components/ui/Hero";

import type { MembershipHeroProps } from "./types";

export default function MembershipHero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: MembershipHeroProps) {
  return (
    <Hero
  badge={badge}
  title={title}
  description={description}
  background="gradient"
  align="left"
  {...(primaryButton
    ? { primaryButton }
    : {})}
  {...(secondaryButton
    ? { secondaryButton }
    : {})}
/>
  );
}