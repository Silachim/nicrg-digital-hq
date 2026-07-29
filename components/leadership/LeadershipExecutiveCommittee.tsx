/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipExecutiveCommittee
 * Version: 2.1.0
 *
 * Purpose:
 * Presents the Executive Committee responsible
 * for strategic management, institutional
 * coordination, and implementation of decisions
 * approved by the Board of Trustees.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";

import LeadershipProfileCard from "./LeadershipProfileCard";

import type { LeadershipExecutiveCommitteeProps } from "./types";

export default function LeadershipExecutiveCommittee({
  badge,
  title,
  description,
  introduction,
  highlights = [],
  members,
}: LeadershipExecutiveCommitteeProps) {
  return (
    <Section
      id="executive-committee"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      {introduction && (
        <div className="mx-auto mt-10 max-w-5xl text-center">
          <p className="text-lg leading-9 text-slate-600">
            {introduction}
          </p>
        </div>
      )}

      {highlights.length > 0 && (
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">
          {highlights.map((item) => (
            <Badge
              key={item}
              variant="primary"
            >
              {item}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <LeadershipProfileCard
            key={member.id}
            member={member}
          />
        ))}
      </div>
    </Section>
  );
}