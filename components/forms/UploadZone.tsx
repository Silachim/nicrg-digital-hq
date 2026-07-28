"use client";

import { UploadCloud } from "lucide-react";

export default function UploadZone() {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center">

      <UploadCloud
        className="mx-auto mb-4 text-slate-400"
        size={48}
      />

      <h3 className="font-semibold">
        Upload Files
      </h3>

      <p className="mt-2 text-slate-500">
        Drag and drop files here or click to browse.
      </p>

    </div>
  );
}