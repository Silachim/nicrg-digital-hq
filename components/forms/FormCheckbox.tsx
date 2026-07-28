"use client";

type FormCheckboxProps = {
  label: string;
  name: string;
};

export default function FormCheckbox({
  label,
  name,
}: FormCheckboxProps) {
  return (
    <label className="flex items-center gap-3">

      <input
        type="checkbox"
        name={name}
        className="h-5 w-5 rounded border-slate-300 text-emerald-700"
      />

      <span>{label}</span>

    </label>
  );
}