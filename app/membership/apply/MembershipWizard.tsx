"use client";

import { MembershipProvider } from "@/contexts/MembershipFormContext";

import MembershipStep1 from "./MembershipStep1";
import MembershipStep2 from "./MembershipStep2";
import MembershipStep3 from "./MembershipStep3";
import MembershipStep4 from "./MembershipStep4";
import MembershipStep5 from "./MembershipStep5";
import MembershipStep6 from "./MembershipStep6";
import MembershipStep7 from "./MembershipStep7";
import MembershipStep8 from "./MembershipStep8";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

const steps = {
  1: <MembershipStep1 />,
  2: <MembershipStep2 />,
  3: <MembershipStep3 />,
  4: <MembershipStep4 />,
  5: <MembershipStep5 />,
  6: <MembershipStep6 />,
  7: <MembershipStep7 />,
  8: <MembershipStep8 />,
};

function WizardContent() {
  const { currentStep } = useMembershipForm();

  return (
    steps[currentStep as keyof typeof steps] ??
    <MembershipStep1 />
  );
}
export default function MembershipWizard() {
  return (
    <MembershipProvider>
      <WizardContent />
    </MembershipProvider>
  );
}