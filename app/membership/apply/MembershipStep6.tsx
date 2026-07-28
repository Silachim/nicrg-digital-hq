"use client";

import {
  Upload,
  FileText,
  UserSquare,
  GraduationCap,
  Award,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

import type { MembershipApplication } from "./membership.types";

export default function MembershipStep6() {
  const { data, updateData } = useMembershipForm();

  const uploadSections: {
    key: keyof MembershipApplication["documents"];
    icon: typeof FileText;
    title: string;
    description: string;
  }[] = [
    {
      key: "cv",
      icon: FileText,
      title: "Curriculum Vitae (Required)",
      description:
        "Upload your most recent CV or résumé.",
    },
    {
      key: "certificates",
      icon: GraduationCap,
      title: "Academic Certificates",
      description:
        "Upload your highest academic qualification.",
    },
    {
      key: "identification",
      icon: UserSquare,
      title: "Government-Issued Identification",
      description:
        "National ID, Passport or Driver's Licence.",
    },
    {
      key: "publications",
      icon: BookOpen,
      title: "Selected Publications",
      description:
        "Upload representative publications.",
    },
    {
      key: "awards",
      icon: Award,
      title: "Awards & Supporting Evidence",
      description:
        "Awards, grants and fellowships.",
    },
  ];

  return (
    <MultiStepFormLayout>

            <FormSectionCard
        title="Supporting Documents"
        description="Upload documents supporting your application."
      >
        <div className="space-y-10">

          {/* Notice */}

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">

            <div className="flex items-start gap-4">

              <ShieldCheck className="text-emerald-700" />

              <div>

                <h3 className="font-semibold text-emerald-900">
                  Document Guidelines
                </h3>

                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-emerald-800">
                  <li>Accepted formats: PDF, DOCX, JPG and PNG.</li>
                  <li>Maximum file size: 10 MB per file.</li>
                  <li>Upload only authentic and verifiable documents.</li>
                  <li>Multiple files are allowed where applicable.</li>
                </ul>

              </div>

            </div>

          </div>

          {/* Upload Areas */}

          {uploadSections.map((section) => {

            const Icon = section.icon;

            const currentValue =
              data.documents[section.key];

            const currentFile =
              currentValue instanceof File
                ? currentValue
                : Array.isArray(currentValue) &&
                  currentValue.length > 0
                ? currentValue[0]
                : null;

            return (

              <div
                key={section.key}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >

                <div className="mb-6 flex items-center gap-3">

                  <Icon className="text-emerald-700" />

                  <div>

                    <h3 className="text-xl font-semibold">
                      {section.title}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {section.description}
                    </p>

                  </div>

                </div>

                <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 px-8 py-10 transition hover:border-emerald-600 hover:bg-emerald-50">

                  <Upload
                    size={40}
                    className="text-slate-400"
                  />

                  <p className="mt-4 font-semibold">
                    Click to Upload
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    PDF • DOCX • JPG • PNG
                  </p>

                  {currentFile && (
                    <p className="mt-4 text-sm font-medium text-emerald-700">
                      ✓ {currentFile.name}
                    </p>
                  )}

                  <input
                    type="file"
                    multiple={
                      section.key !== "cv" &&
                      section.key !== "identification"
                    }
                    className="hidden"
                    onChange={(e) => {

                      const files = e.target.files;

                      if (!files) return;

                      updateData({
                        documents: {
                          ...data.documents,

                          [section.key]:
                            section.key === "cv" ||
                            section.key === "identification"
                              ? files[0] ?? null
                              : Array.from(files),
                        },
                      });

                    }}
                  />

                </label>

              </div>

            );

          })}

          {/* Additional */}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">

            <h3 className="text-xl font-semibold">
              Additional Supporting Documents
            </h3>

            <textarea
  rows={5}
  value={data.documents.additionalDescription}
  onChange={(e) =>
    updateData({
      documents: {
        ...data.documents,
        additionalDescription: e.target.value,
      },
    })
  }
  className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-3"
  placeholder="Describe any additional supporting documents."
/>

          </div>

        </div>

      </FormSectionCard>

      <StepNavigation />

    </MultiStepFormLayout>
  );
}