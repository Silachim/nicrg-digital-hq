"use client";

import FormLayout from "@/components/forms/FormLayout";
import ProgressIndicator from "@/components/forms/ProgressIndicator";

import {
  MembershipProvider,
  useMembershipForm,
} from "@/contexts/MembershipFormContext";

import MembershipStep1 from "./MembershipStep1";
import MembershipStep2 from "./MembershipStep2";
import MembershipStep3 from "./MembershipStep3";
import MembershipStep4 from "./MembershipStep4";
import MembershipStep5 from "./MembershipStep5";
import MembershipStep6 from "./MembershipStep6";
import MembershipStep7 from "./MembershipStep7";
import MembershipStep8 from "./MembershipStep8";

function MembershipApplicationContent() {
  const { currentStep } = useMembershipForm();

  return (
    <FormLayout
      badge="Membership"
      title="NICRG Membership Application"
      description="Join Nigeria's premier interdisciplinary research community."
    >
      <ProgressIndicator />

      {currentStep === 1 && <MembershipStep1 />}
      {currentStep === 2 && <MembershipStep2 />}
      {currentStep === 3 && <MembershipStep3 />}
      {currentStep === 4 && <MembershipStep4 />}
      {currentStep === 5 && <MembershipStep5 />}
      {currentStep === 6 && <MembershipStep6 />}
      {currentStep === 7 && <MembershipStep7 />}
      {currentStep === 8 && <MembershipStep8 />}
    </FormLayout>
  );
}

export default function MembershipApplication() {
  return (
    <MembershipProvider>
      <MembershipApplicationContent />
    </MembershipProvider>
  );
}