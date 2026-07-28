"use client";

type Props = {
  steps: string[];
  current: number;
};

export default function FormProgressSidebar({
  steps,
  current,
}: Props) {
  return (
    <aside className="space-y-4">

      {steps.map((step, index) => (

        <div
          key={step}
          className={`rounded-xl p-4 ${
            index + 1 === current
              ? "bg-emerald-700 text-white"
              : "bg-slate-100"
          }`}
        >
          {index + 1}. {step}
        </div>

      ))}

    </aside>
  );
}