/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipBoardOfTrustees
 * Version: 1.0.0
 *
 * Purpose:
 * Displays the Board of Trustees responsible
 * for institutional oversight, governance,
 * accountability, and long-term stewardship.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type { LeadershipBoardOfTrusteesProps } from "./types";

export default function LeadershipBoardOfTrustees({
  badge,
  title,
  description,
  members,
}: LeadershipBoardOfTrusteesProps) {
  return (
    <Section
      id="board-of-trustees"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <Card
            key={member.id}
            className="h-full"
          >
            <div className="space-y-6">
              <div>
                <Badge variant="secondary">
                  {member.position}
                </Badge>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {member.name}
                </h3>

                {member.credentials && (
                  <p className="mt-2 font-medium text-emerald-700">
                    {member.credentials}
                  </p>
                )}

                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                  {member.office}
                </p>
              </div>

              <p className="leading-8 text-slate-600">
                {member.biography}
              </p>

              {member.expertise.length > 0 && (
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Areas of Expertise
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}