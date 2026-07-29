/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Module
 * Component: ResearchHero
 * Version: 2.0.0
 *
 * Purpose:
 * Displays the hero section for the
 * NICRG Research page.
 * --------------------------------------------------------
 */

import Hero from "@/components/ui/Hero";

import { hero } from "@/content/research";

export default function ResearchHero() {
  return (
    <Hero
      badge={hero.badge}
      title={hero.title}
      description={hero.description}
      primaryButton={hero.primaryButton}
      secondaryButton={hero.secondaryButton}
    />
  );
}