"use client";

import {
  GraduationCap,
  Briefcase,
  FlaskConical,
  Building2,
  Landmark,
  Globe2,
  Building,
  CheckCircle2,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";
import type { MembershipCategory } from "./membership.types";
import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

const categories: {
  id: MembershipCategory;
  title: string;
  icon: typeof GraduationCap;
  description: string;
  benefits: string[];
}[] = [
  {
    id: "Student",
    title: "Student Member",
    icon: GraduationCap,
    description:
      "For undergraduate, postgraduate, and doctoral students interested in research and innovation.",
    benefits: [
      "Research mentoring",
      "Training opportunities",
      "Discounted events",
      "Networking",
    ],
  },
  {
    id: "Early Career Researcher",
    title: "Early Career Researcher",
    icon: FlaskConical,
    description:
      "For researchers within the early stages of their academic or professional careers.",
    benefits: [
      "Research collaborations",
      "Publication support",
      "Mentorship",
      "Funding alerts",
    ],
  },
  {
    id: "Professional Member",
    title: "Professional Member",
    icon: Briefcase,
    description:
      "For professionals working across academia, industry, NGOs, and development organizations.",
    benefits: [
      "Professional network",
      "Expert directory",
      "Policy engagement",
      "Research projects",
    ],
  },
  {
    id: "Research Fellow",
    title: "Research Fellow",
    icon: CheckCircle2,
    description:
      "For accomplished scholars with active research portfolios and leadership experience.",
    benefits: [
      "Leadership roles",
      "Grant opportunities",
      "Editorial activities",
      "Research leadership",
    ],
  },
  {
    id: "Institutional Member",
    title: "Institutional Member",
    icon: Building2,
    description:
      "Universities, institutes, research centres, and educational organizations.",
    benefits: [
      "Institutional partnerships",
      "Joint research",
      "Training programmes",
      "Knowledge exchange",
    ],
  },
  {
    id: "Government Partner",
    title: "Government Partner",
    icon: Landmark,
    description:
      "Government ministries, agencies, commissions, and policy institutions.",
    benefits: [
      "Evidence-based policy",
      "Research consultancy",
      "Capacity development",
      "Policy briefs",
    ],
  },
  {
    id: "Corporate Partner",
    title: "Corporate Partner",
    icon: Building,
    description:
      "Private sector organizations supporting innovation and sustainable development.",
    benefits: [
      "Research partnerships",
      "CSR initiatives",
      "Innovation projects",
      "Knowledge exchange",
    ],
  },
  {
    id: "International Collaborator",
    title: "International Collaborator",
    icon: Globe2,
    description:
      "Researchers and institutions outside Nigeria seeking global collaboration.",
    benefits: [
      "International partnerships",
      "Joint publications",
      "Exchange programmes",
      "Global research network",
    ],
  },
];

export default function MembershipStep1() {
  const { data, updateData } =
    useMembershipForm();

const selected = data.membershipCategory;

  return (
    <MultiStepFormLayout>

      <FormSectionCard
        title="Membership Category"
        description="Select the membership category that best describes you or your organisation."
      >

        <div className="grid gap-6 md:grid-cols-2">

          {categories.map((category) => {
            const Icon = category.icon;

            const active =
              selected === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  updateData({
                    membershipCategory:
                      category.id,
                  })
                }
                className={`
                  rounded-2xl
                  border
                  p-6
                  text-left
                  transition-all
                  duration-200

                  ${
                    active
                      ? "border-emerald-700 bg-emerald-50 shadow-lg"
                      : "border-slate-200 hover:border-emerald-500 hover:shadow-md"
                  }
                `}
              >

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-emerald-100 p-3">
                    <Icon
                      size={28}
                      className="text-emerald-700"
                    />
                  </div>

                  <div>

                    <h3 className="text-xl font-semibold">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-600">
                      {category.description}
                    </p>

                  </div>

                </div>

                <div className="mt-6">

                  <h4 className="font-semibold text-slate-900">
                    Benefits
                  </h4>

                  <ul className="mt-3 space-y-2 text-sm text-slate-600">

                    {category.benefits.map(
                      (benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-emerald-600"
                          />

                          {benefit}
                        </li>
                      )
                    )}

                  </ul>

                </div>

              </button>
            );
          })}

        </div>

        <div className="mt-10 rounded-2xl bg-slate-50 p-6">

          <h3 className="text-lg font-semibold">
            Before You Continue
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Membership applications are reviewed by the
            NICRG Membership Committee. Selecting the
            correct category ensures that your application
            is assessed using the appropriate eligibility
            criteria and benefits package.
          </p>

        </div>

      </FormSectionCard>

      <StepNavigation
        disableNext={!selected}
      />

    </MultiStepFormLayout>
  );
}