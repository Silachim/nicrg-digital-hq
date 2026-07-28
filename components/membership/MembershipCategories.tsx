/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Membership Component
 * Component: MembershipCategories
 * Version: 3.0.0
 *
 * Purpose:
 * Displays NICRG membership categories
 * organised by membership pathway.
 *
 * This component is presentation-only.
 * All data comes from the centralized
 * membership content module.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import MembershipTierCard from "./MembershipTierCard";

import type { MembershipCategoriesProps } from "./types";

export default function MembershipCategories({
  badge,
  title,
  description,
  groups,
}: MembershipCategoriesProps) {
  return (
    <Section background="slate">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 space-y-20">
        {groups.map((group) => (
          <section
            key={group.title}
            aria-labelledby={`membership-group-${group.title}`}
            className="space-y-10"
          >
            <div className="max-w-3xl">
              <h3
                id={`membership-group-${group.title}`}
                className="text-3xl font-bold text-slate-900"
              >
                {group.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {group.description}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {group.options.map((option) => (
                <MembershipTierCard
  key={option.title}
  title={option.title}
  description={option.description}
  benefits={option.benefits}
  {...(option.badge
    ? { badge: option.badge }
    : {})}
  {...(option.annualFee
    ? { annualFee: option.annualFee }
    : {})}
  {...(option.href
    ? { href: option.href }
    : {})}
/>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}