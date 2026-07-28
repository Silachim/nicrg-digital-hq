"use client";

type FormTextareaProps = {
  label: string;
  name: string;
  rows?: number;
  placeholder?: string;
};

export default function FormTextarea({
  label,
  name,
  rows = 5,
  placeholder,
}: FormTextareaProps) {
  return (
    <div className="space-y-2">

      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          px-4
          py-3
          outline-none
          transition
          focus:border-emerald-700
          focus:ring-2
          focus:ring-emerald-100
        "
      />

    </div>
  );
}