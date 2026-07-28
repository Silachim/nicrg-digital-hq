/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Programmes Component
 * Component: ProgrammesHero
 * Version: 2.0.0
 *
 * Purpose:
 * Hero section for the Programmes page.
 *
 * Uses centralized Hero button types.
 *
 * Used In:
 * • Programmes Page
 *
 * Author:
 * NICRG Digital HQ
 * --------------------------------------------------------
 */

import Hero from "@/components/ui/Hero";

import type {
  HeroButton,
} from "@/components/ui/Hero";

type ProgrammesHeroProps = {
  badge: string;

  title: string;

  description: string;

  primaryButton: HeroButton;

  secondaryButton: HeroButton;
};

export default function ProgrammesHero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: ProgrammesHeroProps) {
  return (
    <Hero
      badge={badge}
      title={title}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
    />
  );
}