import ExecutiveDashboard from "@/components/dashboard/ExecutiveDashboard";

import type {
  ActivitiesDashboardProps,
} from "./types";


export default function ActivitiesDashboard({
  hero,
  overview,
  statistics,
  events,
}: ActivitiesDashboardProps) {


  const metrics = statistics.map((item) => ({
    value: item.value,
    title: item.label,
    category: "Activities",
    status: "Active" as const,
  }));


  const indicators = events.map((event) => ({
    title: event.title,
    value: 100,
    status: "Growing" as const,
    description:
      `${event.date} • ${event.location}`,
  }));


  return (
    <ExecutiveDashboard

      badge={hero.badge}

      title={hero.title}

      description={
        `${hero.description} ${overview.description}`
      }

      metrics={metrics}

      indicators={indicators}

      outlook={{
        phase: "Institutional Growth",

        priority:
          "Expanding research activities, partnerships, and knowledge dissemination.",

        milestone:
          "Increasing engagement through conferences, programmes, and initiatives.",

        vision:
          overview.title,
      }}

      footer={{
        lastUpdated:
          "2026",

        reportingCycle:
          "Annual",

        framework:
          "NICRG Activities Framework",

        dataSource:
          "Institutional Activities Database",

        version:
          "1.0",
      }}

    />

  );
}