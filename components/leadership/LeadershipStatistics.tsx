/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipStatistics
 * Version: 2.0.0
 *
 * Purpose:
 * Displays high-level leadership statistics
 * highlighting the structure, capacity, and
 * institutional reach of NICRG.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StatisticStrip from "@/components/ui/StatisticStrip";

import type { LeadershipStatisticsProps } from "./types";

export default function LeadershipStatistics({
  badge,
  title,
  description,
  statistics,
}: LeadershipStatisticsProps) {
  return (
    <Section
      id="leadership-statistics"
      background="emerald"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
        align="center"
      />

      <div className="mt-16">
        <StatisticStrip statistics={statistics} />
      </div>

      <div className="mx-auto mt-12 max-w-4xl text-center">
        <p className="text-lg leading-9 text-slate-700">
          NICRG&apos;s leadership model combines strategic governance,
          executive management, academic leadership, financial
          accountability, interdisciplinary research coordination,
          and community engagement to ensure effective institutional
          performance and long-term sustainability.
        </p>
      </div>
    </Section>
  );
}