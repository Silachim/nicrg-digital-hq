/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipHero
 * Version: 2.0.0
 *
 * Purpose:
 * Introduces the institutional leadership of NICRG,
 * emphasizing stewardship, transparency,
 * collaboration, and service.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import type { LeadershipHeroProps } from "./types";

export default function LeadershipHero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: LeadershipHeroProps) {
  return (
    <Section background="emerald">
      <div className="mx-auto max-w-5xl text-center">
        <Badge variant="primary">
          {badge}
        </Badge>

        <h1 className="mt-8 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
          {title}
        </h1>

        <p className="mx-auto mt-8 max-w-4xl text-xl leading-9 text-slate-700">
          {description}
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button
            href={primaryButton.href}
            variant="primary"
          >
            {primaryButton.label}
          </Button>

          <Button
            href={secondaryButton.href}
            variant="secondary"
          >
            {secondaryButton.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}