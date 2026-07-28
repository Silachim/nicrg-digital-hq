import StatisticStrip from "@/components/ui/StatisticStrip";

import type {
  PublicationMetric,
} from "./types";

type PublicationStatisticsProps = {
  statistics: readonly PublicationMetric[];
};

export default function PublicationStatistics({
  statistics,
}: PublicationStatisticsProps) {
  return (
    <StatisticStrip
      stats={statistics}
    />
  );
}