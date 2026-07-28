"use client";

import { CircleCheckBig } from "lucide-react";

type FormSuccessProps = {
  reference: string;
};

export default function FormSuccess({
  reference,
}: FormSuccessProps) {
  return (
    <div className="rounded-2xl bg-emerald-50 p-10 text-center">

      <CircleCheckBig
        className="mx-auto mb-6 text-emerald-700"
        size={56}
      />

      <h2 className="text-3xl font-bold">
        Submission Successful
      </h2>

      <p className="mt-4 text-slate-600">
        Your application has been received successfully.
      </p>

      <div className="mx-auto mt-8 max-w-md rounded-xl border border-emerald-200 bg-white p-5">
        <p className="text-sm text-slate-500">
          Application Reference Number
        </p>

        <p className="mt-2 font-mono text-xl font-semibold tracking-wide text-emerald-700">
          {reference}
        </p>
      </div>

    </div>
  );
}