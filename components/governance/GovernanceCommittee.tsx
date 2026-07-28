/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceCommittee
 * Version: 4.1.0
 *
 * Purpose:
 * Presents NICRG's standing committees,
 * highlighting their mandates and
 * governance responsibilities.
 *
 * Uses centralized governance types.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import GovernanceCommitteeCard from "./GovernanceCommitteeCard";

import type {
  GovernanceCommitteeProps,
  Committee,
  CommitteeIcon,
} from "./types";

import {
  ShieldCheck,
  GraduationCap,
  Scale,
  Briefcase,
  Landmark,
  Globe,
} from "lucide-react";

const committeeIcons: Record<
  CommitteeIcon,
  React.ReactNode
> = {
  governance: <ShieldCheck className="h-8 w-8" />,
  research: <GraduationCap className="h-8 w-8" />,
  ethics: <Scale className="h-8 w-8" />,
  finance: <Briefcase className="h-8 w-8" />,
  partnerships: <Landmark className="h-8 w-8" />,
  international: <Globe className="h-8 w-8" />,
};

export default function GovernanceCommittee({
  badge,
  title,
  description,
  committees,
}: GovernanceCommitteeProps) {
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
        {committees.map(
          (committee: Committee, index) => (
            <GovernanceCommitteeCard
              key={`${committee.committee}-${index}`}
              committeeName={committee.committee}
              mandate={committee.mandate}
              {...(committee.chair
                ? {
                    chair: {
                      name: committee.chair,
                    },
                  }
                : {})}
              {...(committee.members !== undefined
                ? {
                    memberCount: committee.members,
                  }
                : {})}
              {...(committee.status
                ? {
                    status: committee.status,
                  }
                : {})}
              {...(committee.href
                ? {
                    href: committee.href,
                  }
                : {})}
              {...(committee.icon
                ? {
                    icon: committeeIcons[committee.icon],
                  }
                : {})}
            />
          )
        )}
      </div>
    </Section>
  );
}