/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipTimeline
 * Version: 2.0.0
 *
 * Purpose:
 * Displays the evolution of NICRG's institutional
 * leadership and governance through key milestones.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export type LeadershipTimelineMilestone = {
  year: string;
  title: string;
  description: string;
};

export type LeadershipTimelineProps = {
  badge: string;
  title: string;
  description: string;
  milestones: LeadershipTimelineMilestone[];
};

export default function LeadershipTimeline({
  badge,
  title,
  description,
  milestones,
}: LeadershipTimelineProps) {
  return (
    <Section
      id="leadership-timeline"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-16 max-w-5xl">
        <div className="relative border-l-2 border-emerald-200 pl-8">
          {milestones.map((milestone, index) => (
            <div
              key={`${milestone.year}-${index}`}
              className="relative pb-12 last:pb-0"
            >
              <div className="absolute -left-[41px] top-3 h-6 w-6 rounded-full border-4 border-white bg-emerald-600 shadow" />

              <Card className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Badge variant="primary">
                  {milestone.year}
                </Badge>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {milestone.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {milestone.description}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}