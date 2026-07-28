"use client";

import { ReactNode } from "react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";
import ProgressIndicator from "./ProgressIndicator";

type MultiStepFormLayoutProps = {
  children: ReactNode;
};

export default function MultiStepFormLayout({
  children,
}: MultiStepFormLayoutProps) {
  const { currentStep } = useMembershipForm();

  return (
    <div className="mx-auto max-w-4xl">
      <ProgressIndicator />

      <div className="mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
          Membership Application
        </h2>

        <p className="mt-2 text-slate-500">
          Step {currentStep} of 8
        </p>
      </div>

      {children}
    </div>
  );
}