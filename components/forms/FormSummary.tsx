"use client";

import { ReactNode } from "react";

export default function FormSummary({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
      {children}
    </section>
  );
}