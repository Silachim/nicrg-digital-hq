/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterImpact
 * Version: 1.1.0
 *
 * Purpose:
 * Demonstrates the anticipated and measurable
 * impact of a Strategic Research Cluster on
 * research, policy, institutions, industry,
 * and society.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Landmark,
  GraduationCap,
  Users,
  Lightbulb,
  Globe2,
  BriefcaseBusiness,
  ShieldCheck,
  Building2,
  ArrowRight,
  Target,
} from "lucide-react";

const impactIcons = {
  policy: Landmark,
  education: GraduationCap,
  society: Users,
  innovation: Lightbulb,
  capacity: BriefcaseBusiness,
  equity: ShieldCheck,
  institution: Building2,
  global: Globe2,
} as const;

type ImpactArea = {
  id: string;
  title: string;
  description: string;
  beneficiaries: string[];
  icon: keyof typeof impactIcons;
};

type ClusterImpactProps = {
  badge: string;
  title: string;
  description: string;
  impactAreas: ImpactArea[];
  sdgs: string[];
  longTermVision: string;
};

export default function ClusterImpact({
  badge,
  title,
  description,
  impactAreas,
  sdgs,
  longTermVision,
}: ClusterImpactProps) {
  return (
    <Section
      id="impact"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Every Strategic Research Cluster exists to generate measurable
          improvements in policy, institutions, education, innovation,
          economic development, and community wellbeing through rigorous
          interdisciplinary research and evidence-informed practice.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {impactAreas.map((impact) => {
          const Icon = impactIcons[impact.icon] ?? Globe2;

          return (
            <Card
              key={impact.id}
              className="transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {impact.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {impact.description}
                  </p>

                  <div className="mt-8">
                    <h4 className="font-semibold text-slate-900">
                      Primary Beneficiaries
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {impact.beneficiaries.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700">
                    <ArrowRight className="h-5 w-5" />
                    Expected Long-Term Impact
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <Target className="h-7 w-7 text-emerald-700" />

            <h3 className="text-2xl font-bold text-slate-900">
              Sustainable Development Goals
            </h3>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {sdgs.map((goal) => (
              <Badge
                key={goal}
                variant="primary"
              >
                {goal}
              </Badge>
            ))}
          </div>

          <p className="mt-8 leading-8 text-slate-600">
            Research conducted within this Strategic Research Cluster
            contributes directly to Nigeria's national development priorities
            while supporting the United Nations Sustainable Development Goals
            through interdisciplinary knowledge generation, innovation, and
            evidence-informed policy.
          </p>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-white">
          <h3 className="text-2xl font-bold text-slate-900">
            Long-Term Vision
          </h3>

          <p className="mt-6 leading-9 text-slate-600">
            {longTermVision}
          </p>
        </Card>
      </div>
    </Section>
  );
}