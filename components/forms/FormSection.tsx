"use client";

import { ReactNode } from "react";

type FormSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export default function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <section className="mb-12">

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-3xl text-slate-600">
            {description}
          </p>
        )}

      </div>

      <div className="space-y-6">

        {children}

      </div>

    </section>
  );
}