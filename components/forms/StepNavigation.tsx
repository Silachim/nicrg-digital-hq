"use client";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

type StepNavigationProps = {
  disableNext?: boolean;
  nextLabel?: string;
};

export default function StepNavigation({
  disableNext = false,
  nextLabel = "Continue",
}: StepNavigationProps) {
  const {
    currentStep,
    nextStep,
    previousStep,
  } = useMembershipForm();

  return (
    <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-8">

      <button
        type="button"
        onClick={previousStep}
        disabled={currentStep === 1}
        className="
          rounded-xl
          border
          border-slate-300
          px-6
          py-3
          font-medium
          transition
          disabled:cursor-not-allowed
          disabled:opacity-40
          hover:border-emerald-700
        "
      >
        Previous
      </button>

      <span className="text-sm text-slate-500">
        Step {currentStep} of 8
      </span>

      <button
        type="button"
        onClick={nextStep}
        disabled={
          disableNext ||
          currentStep === 8
        }
        className="
          rounded-xl
          bg-emerald-700
          px-6
          py-3
          font-semibold
          text-white
          transition
          hover:bg-emerald-800
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        {nextLabel}
      </button>

    </div>
  );
}