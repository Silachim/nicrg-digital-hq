"use client";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";

import MembershipSuccess from "./MembershipSuccess";

export default function MembershipStep8() {
  // Replace this with your generated reference if available.
  const reference = "NICRG-2026-000001";

  return (
    <MultiStepFormLayout>
      <FormSectionCard
        title="Application Submitted"
        description="Your membership application has been submitted successfully."
      >
        <MembershipSuccess reference={reference} />
      </FormSectionCard>
    </MultiStepFormLayout>
  );
}