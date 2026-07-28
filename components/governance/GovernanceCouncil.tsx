/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceCouncil
 * Version: 3.0.0
 *
 * Purpose:
 * Displays NICRG's Governing Council,
 * Executive Council, Board of Trustees,
 * and Advisory Council.
 *
 * Uses centralized shared types.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import GovernanceCouncilCard from "./GovernanceCouncilCard";

import { UserRound } from "lucide-react";

import type {
  CouncilMember,
  GovernanceCouncilProps,
} from "./types";

export default function GovernanceCouncil({
  badge,
  title,
  description,
  members,
}: GovernanceCouncilProps) {
  return (
    <Section
      background="slate"
      className="scroll-mt-28"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member: CouncilMember) => (
          <GovernanceCouncilCard
            key={member.name}
            name={member.name}
            position={member.position}
            department={member.department}
            biography={member.biography}
            status={member.status}
            image={
              member.image ?? (
                <UserRound className="h-10 w-10" />
              )
            }
            href={member.href}
            buttonLabel={
              member.buttonLabel ?? "View Profile"
            }
          />
        ))}
      </div>
    </Section>
  );
}