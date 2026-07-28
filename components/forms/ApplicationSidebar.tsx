"use client";

import {
  Clock3,
  ShieldCheck,
  FileCheck,
  Mail,
} from "lucide-react";

export default function ApplicationSidebar() {
  return (
    <div className="sticky top-28 space-y-6">

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h3 className="text-xl font-bold">
          Before You Apply
        </h3>

        <div className="mt-8 space-y-6">

          <div className="flex gap-4">

            <Clock3 className="text-emerald-700" />

            <div>

              <h4 className="font-semibold">
                Estimated Time
              </h4>

              <p className="text-sm text-slate-600">
                Approximately 10–15 minutes.
              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <FileCheck className="text-emerald-700" />

            <div>

              <h4 className="font-semibold">
                Required Documents
              </h4>

              <p className="text-sm text-slate-600">
                CV, supporting documents,
                and identification where applicable.
              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <ShieldCheck className="text-emerald-700" />

            <div>

              <h4 className="font-semibold">
                Secure Submission
              </h4>

              <p className="text-sm text-slate-600">
                Your information is handled confidentially.
              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <Mail className="text-emerald-700" />

            <div>

              <h4 className="font-semibold">
                Confirmation
              </h4>

              <p className="text-sm text-slate-600">
                A confirmation email will be sent immediately after submission.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}