/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Module
 * Component: ResearchPhilosophy
 * Version: 2.0.0
 *
 * Purpose:
 * Presents NICRG's research philosophy and
 * the four foundational pillars that guide
 * interdisciplinary research.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

import { philosophy } from "@/content/research";

import {
  Search,
  Lightbulb,
  ShieldCheck,
  ArrowRightLeft,
} from "lucide-react";

const iconMap = {
  reveal: Search,
  empower: Lightbulb,
  challenge: ShieldCheck,
  transform: ArrowRightLeft,
};

export default function ResearchPhilosophy() {
  return (
    <Section background="slate">
      <SectionHeader
        badge={philosophy.badge}
        title={philosophy.title}
        description={philosophy.description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {philosophy.identities.map((item) => {
          const IconComponent =
            iconMap[item.title.toLowerCase() as keyof typeof iconMap] ??
            Search;

          return (
            <Card
              key={item.title}
              className="h-full text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                <Icon
                  icon={IconComponent}
                  className="h-8 w-8 text-emerald-700"
                />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {item.description}
              </p>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}