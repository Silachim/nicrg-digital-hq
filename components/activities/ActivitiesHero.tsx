/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Activities Component
 * Component: ActivitiesHero
 * --------------------------------------------------------
 */

import Hero from "@/components/ui/Hero";

type HeroButton = {
  label: string;
  href: string;
};

type ActivitiesHeroProps = {
  badge: string;
  title: string;
  description: string;
  primaryButton: HeroButton;
  secondaryButton: HeroButton;
};

export default function ActivitiesHero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: ActivitiesHeroProps) {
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