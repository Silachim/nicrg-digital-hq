/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Component
 * Component: ResearchOverview
 * Version: 2.0.0
 *
 * Purpose:
 * Introduces NICRG's interdisciplinary research
 * ecosystem and prepares visitors for the
 * Strategic Research Clusters.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

import {
  Microscope,
  Network,
  Landmark,
  Globe,
} from "lucide-react";

type ResearchOverviewProps = {
  badge: string;
  title: string;
  description: string;
};

const pillars = [
  {
    title: "Interdisciplinary Research",
    description:
      "Researchers from diverse disciplines collaborate to address complex national and global challenges through integrated scholarship.",
    icon: Microscope,
  },
  {
    title: "Strategic Research Clusters",
    description:
      "Five Strategic Research Clusters organize expertise around education, health, technology, governance, and community development.",
    icon: Network,
  },
  {
    title: "Evidence-Informed Policy",
    description:
      "Research findings are translated into policy briefs, technical reports, institutional recommendations, and practical solutions.",
    icon: Landmark,
  },
  {
    title: "National & Global Impact",
    description:
      "NICRG advances research that strengthens institutions, influences public policy, empowers communities, and contributes to sustainable development.",
    icon: Globe,
  },
];

export default function ResearchOverview({
  badge,
  title,
  description,
}: ResearchOverviewProps) {
  return (
    <Section
      id="research-overview"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-10 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          NICRG's research ecosystem is designed to connect rigorous
          interdisciplinary scholarship with practical solutions for
          education, governance, health, technology, enterprise, and
          community development. Through collaborative research,
          knowledge translation, and strategic partnerships, the
          organization generates evidence that informs policy,
          strengthens institutions, and improves lives.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;

          return (
            <Card
              key={pillar.title}
              className="text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Icon className="h-8 w-8" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {pillar.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {pillar.description}
              </p>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}