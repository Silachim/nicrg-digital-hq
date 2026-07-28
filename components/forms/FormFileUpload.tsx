"use client";

import { UploadCloud } from "lucide-react";

type FormFileUploadProps = {
  label: string;
  name: string;
};

export default function FormFileUpload({
  label,
  name,
}: FormFileUploadProps) {
  return (
    <div className="space-y-3">

      <label className="block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <label
        className="
          flex
          cursor-pointer
          flex-col
          items-center
          justify-center
          rounded-2xl
          border-2
          border-dashed
          border-slate-300
          px-6
          py-10
          text-center
          transition
          hover:border-emerald-700
          hover:bg-emerald-50
        "
      >

        <UploadCloud
          size={40}
          className="mb-4 text-emerald-700"
        />

        <span className="font-semibold">
          Click to upload
        </span>

        <span className="mt-2 text-sm text-slate-500">
          PDF, DOCX, JPG, PNG
        </span>

        <input
          type="file"
          name={name}
          className="hidden"
        />

      </label>

    </div>
  );
}