"use client";

import { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  required?: boolean;
  children: ReactNode;
  helperText?: string;
};

export default function FormField({
  label,
  required = false,
  helperText,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block font-medium text-slate-900">
        {label}
        {required && (
          <span className="ml-1 text-red-600">*</span>
        )}
      </label>

      {children}

      {helperText && (
        <p className="text-sm text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  );
}