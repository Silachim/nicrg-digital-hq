/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipStructure
 * Version: 1.0.0
 *
 * Purpose:
 * Displays the institutional leadership structure
 * and reporting relationships within NICRG.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type {
  LeadershipStructureProps,
  LeadershipStructureLevel,
} from "./types";

function StructureLevel({
  title,
  description,
  offices,
}: LeadershipStructureLevel) {
  return (
    <Card className="h-full">
      <div className="space-y-6">
        <div>
          <Badge variant="primary">
            {title}
          </Badge>

          <p className="mt-4 leading-7 text-slate-600">
            {description}
          </p>
        </div>

        <div className="space-y-3">
          {offices.map((office) => (
            <div
              key={office}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <p className="font-medium text-slate-900">
                {office}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default function LeadershipStructure({
  badge,
  title,
  description,
  levels,
}: LeadershipStructureProps) {
  return (
    <Section
      id="leadership-structure"
      background="slate"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
        {levels.map((level) => (
          <StructureLevel
            key={level.title}
            {...level}
          />
        ))}
      </div>
    </Section>
  );
}