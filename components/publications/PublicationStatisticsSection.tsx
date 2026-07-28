import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import PublicationStatistics from "./PublicationStatistics";

import type { PublicationMetric } from "./types";

type PublicationStatisticsSectionProps = {
  badge: string;
  title: string;
  description: string;
  statistics: readonly PublicationMetric[];
};

export default function PublicationStatisticsSection({
  badge,
  title,
  description,
  statistics,
}: PublicationStatisticsSectionProps) {
  return (
    <Section background="white">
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