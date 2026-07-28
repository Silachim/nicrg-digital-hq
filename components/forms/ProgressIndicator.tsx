"use client";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

const steps = [
  "Category",
  "Personal",
  "Professional",
  "Research",
  "Institution",
  "Documents",
  "Review",
  "Submit",
];

export default function ProgressIndicator() {
  const { currentStep } = useMembershipForm();

  const percentage = (currentStep / steps.length) * 100;

  return (
    <div className="mb-10">

      <div className="mb-3 flex items-center justify-between">

        <span className="text-sm font-semibold text-emerald-700">
          Membership Application
        </span>

        <span className="text-sm text-slate-500">
          Step {currentStep} of {steps.length}
        </span>

      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-200">

        <div
          className="h-full rounded-full bg-emerald-700 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      <div className="mt-4 grid grid-cols-8 gap-2">

        {steps.map((step, index) => {
          const active = currentStep >= index + 1;

          return (
            <div
              key={step}
              className="text-center"
            >
              <div
                className={`
                  mx-auto
                  mb-2
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  text-xs
                  font-semibold

                  ${
                    active
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-200 text-slate-500"
                  }
                `}
              >
                {index + 1}
              </div>

              <p
                className={`
                  text-xs

                  ${
                    active
                      ? "font-medium text-slate-900"
                      : "text-slate-400"
                  }
                `}
              >
                {step}
              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
}