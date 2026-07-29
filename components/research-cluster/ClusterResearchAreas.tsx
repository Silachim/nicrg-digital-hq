/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterResearchAreas
 * Version: 1.0.0
 *
 * Purpose:
 * Displays all research areas within a Strategic
 * Research Cluster. Each area includes a concise
 * description to help visitors understand the
 * cluster's scope of research.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  ArrowRight,
  BookOpen,
} from "lucide-react";

type ResearchArea = {
  id: string;
  title: string;
  description: string;
};

type ClusterResearchAreasProps = {
  badge: string;
  title: string;
  description: string;

  researchAreas: ResearchArea[];
};

export default function ClusterResearchAreas({
  badge,
  title,
  description,
  researchAreas,
}: ClusterResearchAreasProps) {
  return (
    <Section
      id="research-areas"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          The following research areas collectively
          define the interdisciplinary scope of this
          Strategic Research Cluster. They provide
          opportunities for collaborative research,
          policy engagement, innovation, capacity
          development, and societal impact.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {researchAreas.map((area, index) => (
          <Card
            key={area.id}
            className="group h-full transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
                <BookOpen className="h-7 w-7 text-emerald-700" />
              </div>

              <Badge variant="primary">
                {String(index + 1).padStart(2, "0")}
              </Badge>
            </div>

            <h3 className="mt-6 text-xl font-bold leading-8 text-slate-900">
              {area.title}
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              {area.description}
            </p>

            <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700 transition-all group-hover:gap-3">
              <span>Explore Research Area</span>

              <ArrowRight className="h-5 w-5" />
            </div>
          </Card>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-5xl rounded-3xl border border-emerald-100 bg-emerald-50 p-10 text-center">
        <h3 className="text-2xl font-bold text-slate-900">
          Growing Research Portfolio
        </h3>

        <p className="mt-5 leading-9 text-slate-600">
          NICRG continuously expands its research
          portfolio in response to emerging national,
          regional, and global priorities. Additional
          research areas may be established as new
          scientific challenges, policy needs,
          technological innovations, and societal
          opportunities emerge.
        </p>
      </div>
    </Section>
  );
}