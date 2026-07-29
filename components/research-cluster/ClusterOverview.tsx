/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterOverview
 * Version: 1.0.0
 *
 * Purpose:
 * Provides a comprehensive overview of a
 * Strategic Research Cluster, including its
 * purpose, vision, mission, strategic priorities,
 * and alignment with national development.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Eye,
  Target,
  Lightbulb,
  Globe2,
} from "lucide-react";

type ClusterOverviewProps = {
  badge: string;

  title: string;

  description: string;

  overview: string;

  vision: string;

  mission: string;

  strategicPriorities: string[];

  sdgs: string[];
};

export default function ClusterOverview({
  badge,
  title,
  description,
  overview,
  vision,
  mission,
  strategicPriorities,
  sdgs,
}: ClusterOverviewProps) {
  return (
    <Section
      id="overview"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      {/* Cluster Overview */}

      <div className="mx-auto mt-12 max-w-5xl">
        <Card>
          <p className="text-lg leading-9 text-slate-600">
            {overview}
          </p>
        </Card>
      </div>

      {/* Vision & Mission */}

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-emerald-100 p-3">
              <Eye className="h-7 w-7 text-emerald-700" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Vision
            </h3>
          </div>

          <p className="mt-6 leading-8 text-slate-600">
            {vision}
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-blue-100 p-3">
              <Target className="h-7 w-7 text-blue-700" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Mission
            </h3>
          </div>

          <p className="mt-6 leading-8 text-slate-600">
            {mission}
          </p>
        </Card>
      </div>

      {/* Strategic Priorities */}

      <div className="mt-16">
        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-2xl bg-amber-100 p-3">
            <Lightbulb className="h-7 w-7 text-amber-700" />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              Strategic Priorities
            </h3>

            <p className="mt-2 text-slate-600">
              Core priorities guiding research,
              collaboration, innovation, and measurable
              societal impact.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {strategicPriorities.map((priority) => (
            <Card
              key={priority}
              className="border-l-4 border-emerald-600"
            >
              <p className="leading-8 text-slate-700">
                {priority}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* SDG Alignment */}

      <div className="mt-16">
        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-2xl bg-green-100 p-3">
            <Globe2 className="h-7 w-7 text-green-700" />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              Sustainable Development Goals Alignment
            </h3>

            <p className="mt-2 text-slate-600">
              This Strategic Research Cluster supports
              multiple United Nations Sustainable
              Development Goals through interdisciplinary
              research and evidence-informed solutions.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {sdgs.map((goal) => (
            <Badge
              key={goal}
              variant="primary"
            >
              {goal}
            </Badge>
          ))}
        </div>
      </div>
    </Section>
  );
}