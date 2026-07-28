/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Component: ExecutiveDashboard
 * Version: 2.2.0
 *
 * Purpose:
 * Reusable executive-level dashboard component
 * for institutional reporting, performance
 * monitoring, strategic outlook, and metrics.
 *
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import ExecutiveMetricCard from "./ExecutiveMetricCard";
import PerformanceIndicator from "./PerformanceIndicator";
import StrategicOutlook from "./StrategicOutlook";
import DashboardFooter from "./DashboardFooter";

import type { ExecutiveDashboardProps } from "./types";

export default function ExecutiveDashboard({
  badge,
  title,
  description,
  metrics,
  indicators,
  outlook,
  footer,
}: ExecutiveDashboardProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      {/* Executive Metrics */}

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <ExecutiveMetricCard
            key={metric.title}
            value={metric.value}
            title={metric.title}
            category={metric.category}
            status={metric.status}
            {...(metric.description
              ? { description: metric.description }
              : {})}
          />
        ))}
      </div>

      {/* Performance Indicators */}

      <div className="mt-20">
        <h2 className="mb-8 text-3xl font-bold text-slate-900">
          Institutional Performance Snapshot
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {indicators.map((indicator) => (
            <PerformanceIndicator
              key={indicator.title}
              title={indicator.title}
              value={indicator.value}
              status={indicator.status}
              {...(indicator.color
                ? { color: indicator.color }
                : {})}
              {...(indicator.description
                ? { description: indicator.description }
                : {})}
            />
          ))}
        </div>
      </div>

      {/* Strategic Outlook */}

      <div className="mt-20">
        <StrategicOutlook
          phase={outlook.phase}
          priority={outlook.priority}
          milestone={outlook.milestone}
          vision={outlook.vision}
        />
      </div>

      {/* Footer */}

      <DashboardFooter
        lastUpdated={footer.lastUpdated}
        reportingCycle={footer.reportingCycle}
        framework={footer.framework}
        {...(footer.dataSource
          ? { dataSource: footer.dataSource }
          : {})}
        {...(footer.version
          ? { version: footer.version }
          : {})}
      />
    </Section>
  );
}