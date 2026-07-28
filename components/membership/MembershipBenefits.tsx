/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Membership Component
 * Component: MembershipBenefits
 * Version: 3.0.0
 *
 * Purpose:
 * Highlights the value of NICRG membership
 * by showcasing the professional,
 * collaborative, and developmental
 * benefits available to every member.
 *
 * This component is presentation-only.
 * All textual content comes from the
 * centralized content module.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

import MembershipBenefitCard from "./MembershipBenefitCard";
import type { MembershipBenefitsProps } from "./types";

import {
  Network,
  BookOpen,
  Award,
  Lightbulb,
  Landmark,
  FileText,
} from "lucide-react";

const iconMap = {
  network: Network,
  book: BookOpen,
  award: Award,
  lightbulb: Lightbulb,
  landmark: Landmark,
  file: FileText,
};

export default function MembershipBenefits({
  badge,
  title,
  description,
  introduction,
  benefits,
}: MembershipBenefitsProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      {introduction && (
        <div className="mx-auto mt-10 max-w-4xl text-center">
          <p className="text-lg leading-9 text-slate-600">
            {introduction}
          </p>
        </div>
      )}

      <div className="mx-auto mt-16 max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
              ? iconMap[benefit.icon]
              : Award;

            return (
              <MembershipBenefitCard
                key={benefit.title}
                {...benefit}
                icon={
                  <Icon className="h-8 w-8" />
                }
              />
            );
          })}
        </div>
      </div>
    </Section>
  );
}