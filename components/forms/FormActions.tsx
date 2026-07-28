"use client";

import { ReactNode } from "react";

export default function FormActions({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mt-10 flex justify-end gap-4">
      {children}
    </div>
  );
}