import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import PublicationStatistics from "./PublicationStatistics";

import type {
  PublicationMetric,
} from "./types";

type PublicationsImpactProps = {
  badge: string;
  title: string;
  description: string;
  statistics: readonly PublicationMetric[];
};

export default function PublicationsImpact({
  badge,
  title,
  description,
  statistics,
}: PublicationsImpactProps) {
  return (
    <Section background="gradient">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16">
        <PublicationStatistics
          statistics={statistics}
        />
      </div>
    </Section>
  );
}