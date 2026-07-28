"use client";

import {
  ShieldCheck,
  Scale,
  FileCheck,
  Signature,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

export default function MembershipStep7() {
  const { data, updateData } = useMembershipForm();

  const declaration = data.declaration;

  return (
    <MultiStepFormLayout>

      <FormSectionCard
        title="Declaration & Consent"
        description="Review and accept the declarations before submitting your application."
      >

        <div className="space-y-10">

          {/* Declaration */}

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <FileCheck className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Applicant Declaration
              </h3>
            </div>

            <p className="leading-8 text-slate-600">
              I certify that the information provided in this application is
              complete, accurate and truthful to the best of my knowledge.
              I understand that providing false information may result in
              rejection of my application or termination of membership.
            </p>

          </div>

          {/* Code */}

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <Scale className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Code of Conduct
              </h3>
            </div>

            <ul className="list-disc space-y-3 pl-6 leading-8 text-slate-600">
              <li>Maintain academic integrity.</li>
              <li>Respect diversity and inclusion.</li>
              <li>Avoid plagiarism and unethical research.</li>
              <li>Represent NICRG professionally.</li>
              <li>Comply with NICRG policies.</li>
            </ul>

          </div>

          {/* Privacy */}

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <ShieldCheck className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Privacy & Data Protection
              </h3>
            </div>

            <p className="leading-8 text-slate-600">
              NICRG processes your information solely for membership
              administration, collaboration, communication and institutional
              purposes in accordance with applicable privacy regulations.
            </p>

          </div>

          {/* Consent */}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">

            <h3 className="text-xl font-semibold">
              Consent
            </h3>

            <div className="mt-8 space-y-5">

              <label className="flex items-start gap-4">

                <input
                  type="checkbox"
                 checked={declaration.informationAccurate}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      informationAccurate: e.target.checked,
    },
  })
}
                  className="mt-1 h-5 w-5"
                />

                <span>
                  I confirm that all information provided is accurate.
                </span>

              </label>

              <label className="flex items-start gap-4">

                <input
                  type="checkbox"
                  checked={declaration.codeOfConduct}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      codeOfConduct: e.target.checked,
    },
  })
}
                  className="mt-1 h-5 w-5"
                />

                <span>
                  I agree to abide by the NICRG Constitution, policies and Code of Conduct.
                </span>

              </label>

              <label className="flex items-start gap-4">

                <input
                  type="checkbox"
                 checked={declaration.privacyConsent}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      privacyConsent: e.target.checked,
    },
  })
}
                  className="mt-1 h-5 w-5"
                />

                <span>
                  I consent to the processing of my personal data.
                </span>

              </label>

              <label className="flex items-start gap-4">

                <input
                  type="checkbox"
                checked={declaration.membershipReviewConsent}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      membershipReviewConsent: e.target.checked,
    },
  })
}
                  className="mt-1 h-5 w-5"
                />

                <span>
                  I understand that membership approval is subject to NICRG review procedures.
                </span>

              </label>

            </div>

          </div>

          {/* Signature */}

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <Signature className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Electronic Signature
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-medium">
                  Full Legal Name
                </label>

                <input
                  value={declaration.electronicSignature}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      electronicSignature: e.target.value,
    },
  })
}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Date
                </label>

                <input
                  type="date"
                  value={declaration.signatureDate}
onChange={(e) =>
  updateData({
    declaration: {
      ...declaration,
      signatureDate: e.target.value,
    },
  })
}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />

              </div>

            </div>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Typing your full name above constitutes your electronic
              signature and confirms acceptance of this declaration.
            </p>

          </div>

        </div>

      </FormSectionCard>

      <StepNavigation />

    </MultiStepFormLayout>
  );
}