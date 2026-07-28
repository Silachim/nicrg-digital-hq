/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceLeadership
 * Version: 2.4.0
 *
 * Purpose:
 * Presents NICRG's Executive Leadership,
 * Secretariat, and senior institutional officers.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import GovernanceLeadershipCard from "./GovernanceLeadershipCard";

import type {
  GovernanceLeadershipProps,
  Leader,
} from "./types";

import { UserRound } from "lucide-react";

export default function GovernanceLeadership({
  badge,
  title,
  description,
  leaders,
}: GovernanceLeadershipProps) {
  return (
    <Section
      background="white"
      className="scroll-mt-28"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {leaders.map((leader: Leader) => (
          <GovernanceLeadershipCard
  key={leader.name}
  name={leader.name}
  title={leader.title}
  biography={leader.biography}
  status={leader.status}
  image={
    leader.image ?? (
      <UserRound className="h-10 w-10" />
    )
  }
  {...(leader.department
    ? { department: leader.department }
    : {})}
  {...(leader.href
    ? { href: leader.href }
    : {})}
  {...(leader.buttonLabel
    ? { buttonLabel: leader.buttonLabel }
    : {})}
/>
        ))}
      </div>
    </Section>
  );
}