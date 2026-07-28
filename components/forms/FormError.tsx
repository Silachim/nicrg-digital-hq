"use client";

import { TriangleAlert } from "lucide-react";

export default function FormError({
  message,
}: {
  message: string;
}) {
  return (
    <div className="rounded-xl border border-red-300 bg-red-50 p-4">

      <div className="flex items-center gap-3">

        <TriangleAlert
          className="text-red-600"
          size={20}
        />

        <span className="text-red-700">
          {message}
        </span>

      </div>

    </div>
  );
}