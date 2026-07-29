import ExecutiveDashboard from "@/components/dashboard/ExecutiveDashboard";

import { researchDashboard } from "@/content/research";

export default function ResearchDashboard() {
  return (
    <ExecutiveDashboard
      badge={researchDashboard.badge}
      title={researchDashboard.title}
      description={researchDashboard.description}
      metrics={researchDashboard.keyMetrics}
      indicators={researchDashboard.performanceIndicators}
      outlook={researchDashboard.outlook}
      footer={researchDashboard.summary}
    />
  );
}