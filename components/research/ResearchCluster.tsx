/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Component
 * Component: ResearchClusters
 * Version: 2.0.0
 *
 * Purpose:
 * Displays NICRG's five Strategic Research
 * Clusters with research area previews.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import { strategicClusters } from "@/content/research/strategicClusters";

import ResearchClusterCard from "./ResearchClusterCard";

import {
  GraduationCap,
  Shield,
  Cpu,
  BriefcaseBusiness,
  Users,
} from "lucide-react";

const iconMap = {
  graduation: GraduationCap,
  shield: Shield,
  cpu: Cpu,
  briefcase: BriefcaseBusiness,
  users: Users,
};

const colorMap = {
  emerald: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  amber: "bg-amber-100 text-amber-700",
  rose: "bg-rose-100 text-rose-700",
};

export default function ResearchClusters() {
  return (
    <Section
      id="research-clusters"
      background="slate"
    >
      <SectionHeader
        badge={strategicClusters.badge}
        title={strategicClusters.title}
        description={strategicClusters.description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {strategicClusters.items.map((cluster) => {
          const Icon =
            iconMap[
              cluster.icon as keyof typeof iconMap
            ];

          const accentColor =
            colorMap[
              cluster.color as keyof typeof colorMap
            ];

          return (
            <ResearchClusterCard
              key={cluster.id}
              cluster={cluster.title}
              shortName={cluster.short}
              description={cluster.description}
              director={cluster.director}
              researchAreas={cluster.researchAreas}
              accentColor={accentColor}
              href={cluster.href}
              icon={<Icon className="h-8 w-8" />}
            />
          );
        })}
      </div>
    </Section>
  );
}