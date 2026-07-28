"use client";

type FormProgressProps = {
  currentStep: number;
  totalSteps: number;
  title?: string;
};

export default function FormProgress({
  currentStep,
  totalSteps,
  title = "Application Progress",
}: FormProgressProps) {

  const percentage =
    (currentStep / totalSteps) * 100;

  return (
    <div className="mb-10">

      <div className="mb-3 flex items-center justify-between">

        <div>

          <h3 className="font-semibold text-slate-900">
            {title}
          </h3>

          <p className="text-sm text-slate-500">
            Step {currentStep} of {totalSteps}
          </p>

        </div>

        <span className="font-semibold text-emerald-700">
          {Math.round(percentage)}%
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

    </div>
  );
}