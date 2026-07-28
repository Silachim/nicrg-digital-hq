/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceFramework
 * Version: 3.0.0
 *
 * Purpose:
 * Introduces NICRG's governance framework.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

import {
  ShieldCheck,
  Landmark,
  Scale,
  Users,
} from "lucide-react";

type GovernanceFrameworkProps = {
  badge: string;
  title: string;
  description: string;
};

const highlights = [
  {
    title: "Strategic Governance",
    description:
      "Provides institutional direction through transparent leadership, accountability, and long-term planning.",
    icon: ShieldCheck,
  },
  {
    title: "Ethical Leadership",
    description:
      "Ensures integrity, responsible stewardship, and compliance across all institutional activities.",
    icon: Scale,
  },
  {
    title: "Institutional Accountability",
    description:
      "Defines reporting structures, oversight mechanisms, and performance monitoring.",
    icon: Landmark,
  },
  {
    title: "Collaborative Decision-Making",
    description:
      "Encourages inclusive participation from leadership, committees, members, and partners.",
    icon: Users,
  },
];

export default function GovernanceFramework({
  badge,
  title,
  description,
}: GovernanceFrameworkProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title}>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Icon className="h-8 w-8" />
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