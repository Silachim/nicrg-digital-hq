/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Component
 * Component: ResearchAreas
 * Version: 1.0.0
 *
 * Purpose:
 * Presents the complete research portfolio
 * across NICRG's five Strategic Research
 * Clusters.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import { strategicClusters } from "@/content/research/strategicClusters";

export default function ResearchAreas() {
  return (
    <Section
      id="research-areas"
      background="slate"
    >
      <SectionHeader
        badge="Research Portfolio"
        title="Research Areas Across the Five Strategic Clusters"
        description="NICRG's research portfolio spans diverse disciplines that collectively address education, health, innovation, governance, enterprise, and community development. Every research area contributes to evidence-informed policy, interdisciplinary collaboration, and sustainable national development."
      />

      <div className="mt-16 space-y-10">
        {strategicClusters.items.map((cluster) => (
          <Card
            key={cluster.id}
            className="transition-all duration-300 hover:shadow-xl"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="lg:max-w-md">
                <Badge variant="primary">
                  {cluster.short}
                </Badge>

                <h3 className="mt-4 text-3xl font-bold text-slate-900">
                  {cluster.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {cluster.description}
                </p>

                <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-emerald-700">
                  Research Director: {cluster.director}
                </p>
              </div>

              <div className="flex-1">
                <h4 className="mb-5 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Research Areas
                </h4>

                <div className="flex flex-wrap gap-3">
                  {cluster.researchAreas.map((area) => (
                    <Badge
                      key={area}
                      variant="secondary"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}