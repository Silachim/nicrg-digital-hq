import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import type { MembershipPrincipleProps } from "./types";


export default function MembershipPrinciple({
  badge,
  title,
  description,
}: MembershipPrincipleProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />
    </Section>
  );
}