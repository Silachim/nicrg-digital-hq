/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceStructure
 * Version: 3.2.0
 *
 * Purpose:
 * Presents NICRG's institutional governance
 * hierarchy and reporting structure.
 *
 * Uses centralized governance types.
 *
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import GovernanceStructureCard from "./GovernanceStructureCard";

import type {
  GovernanceStructureProps,
} from "./types";


export default function GovernanceStructure({
  badge,
  title,
  description,
  structures,
}: GovernanceStructureProps) {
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
        {structures.map((structure) => (
  <GovernanceStructureCard
    key={structure.title}
    title={structure.title}
    description={structure.description}
    {...(structure.reportsTo
      ? { reportsTo: structure.reportsTo }
      : {})}
    {...(structure.members !== undefined
      ? { members: structure.members }
      : {})}
    {...(structure.icon
      ? { icon: structure.icon }
      : {})}
    {...(structure.href
      ? { href: structure.href }
      : {})}
  />
))}
      </div>
    </Section>
  );
}