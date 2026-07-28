"use client";

import Link from "next/link";

import { CheckCircle2 } from "lucide-react";

type Props = {
  reference: string;
};

export default function ApplicationSuccess({
  reference,
}: Props) {
  return (
    <div className="mx-auto max-w-3xl py-20 text-center">

      <CheckCircle2
        size={90}
        className="mx-auto text-emerald-700"
      />

      <h1 className="mt-8 text-5xl font-bold">

        Application Submitted

      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">

        Thank you for submitting your application to the
        Nigerian Interdisciplinary Critical Research Group.
        Our team will carefully review your submission.

      </p>

      <div className="mx-auto mt-12 max-w-md rounded-2xl border border-emerald-200 bg-emerald-50 p-8">

        <p className="text-sm uppercase tracking-widest text-slate-500">
          Reference Number
        </p>

        <h2 className="mt-3 text-3xl font-bold text-emerald-700">
          {reference}
        </h2>

      </div>

      <div className="mt-12">

        <Link
          href="/"
          className="
            rounded-xl
            bg-emerald-700
            px-8
            py-4
            font-semibold
            text-white
            transition
            hover:bg-emerald-800
          "
        >
          Return to Homepage
        </Link>

      </div>

    </div>
  );
}