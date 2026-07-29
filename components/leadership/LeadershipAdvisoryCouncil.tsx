/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipAdvisoryCouncil
 * Version: 1.0.0
 *
 * Purpose:
 * Displays members of the NICRG Advisory Council,
 * highlighting distinguished experts who provide
 * strategic, academic, and technical guidance to
 * the organization.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import LeadershipProfileCard from "./LeadershipProfileCard";

import type { LeadershipExecutiveTeamProps } from "./types";

export default function LeadershipAdvisoryCouncil({
  badge,
  title,
  description,
  members,
}: LeadershipExecutiveTeamProps) {
  return (
    <Section
      id="advisory-council"
      background="slate"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-10 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          The NICRG Advisory Council brings together distinguished scholars,
          policy experts, industry leaders, and development professionals who
          provide independent strategic advice, strengthen institutional
          partnerships, promote research excellence, and support the long-term
          growth of the organization through their experience and expertise.
        </p>
      </div>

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