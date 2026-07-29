/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterThemes
 * Version: 1.0.0
 *
 * Purpose:
 * Presents the major interdisciplinary research
 * themes pursued within a Strategic Research
 * Cluster and demonstrates how they contribute
 * to NICRG's research ecosystem.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Layers3,
  Sparkles,
  Network,
  ArrowRight,
} from "lucide-react";

type ResearchTheme = {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
};

type ClusterThemesProps = {
  badge: string;
  title: string;
  description: string;

  themes: ResearchTheme[];
};

export default function ClusterThemes({
  badge,
  title,
  description,
  themes,
}: ClusterThemesProps) {
  return (
    <Section
      id="research-themes"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Each Strategic Research Cluster is organized
          around interdisciplinary themes that connect
          related research areas, encourage collaboration,
          and support the development of innovative
          solutions for national and global challenges.
        </p>
      </div>

      <div className="mt-16 space-y-8">
        {themes.map((theme, index) => (
          <Card
            key={theme.id}
            className="overflow-hidden transition-all duration-300 hover:shadow-xl"
          >
            <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
              {/* Left Panel */}

              <div className="rounded-3xl bg-emerald-50 p-8">
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                    <Layers3 className="h-8 w-8 text-emerald-700" />
                  </div>

                  <Badge variant="primary">
                    Theme {index + 1}
                  </Badge>
                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {theme.title}
                </h3>

                <p className="mt-6 leading-8 text-slate-600">
                  {theme.summary}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700">
                  <Sparkles className="h-5 w-5" />

                  Strategic Theme
                </div>
              </div>

              {/* Right Panel */}

              <div className="flex flex-col justify-center">
                <div className="mb-6 flex items-center gap-3">
                  <Network className="h-6 w-6 text-emerald-700" />

                  <h4 className="text-xl font-bold text-slate-900">
                    Primary Focus Areas
                  </h4>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {theme.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                    >
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />

                      <span className="leading-7 text-slate-700">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-5xl rounded-3xl border border-slate-200 bg-slate-50 p-10">
        <h3 className="text-center text-2xl font-bold text-slate-900">
          Why Research Themes Matter
        </h3>

        <p className="mt-6 text-center leading-9 text-slate-600">
          Organizing research into strategic themes
          encourages interdisciplinary collaboration,
          reduces duplication, strengthens knowledge
          exchange, improves funding competitiveness,
          and ensures that research findings can be
          translated into practical solutions for
          policymakers, practitioners, industries,
          and communities.
        </p>
      </div>
    </Section>
  );
}