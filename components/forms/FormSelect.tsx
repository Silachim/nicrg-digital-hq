"use client";

type Option = {
  label: string;
  value: string;
};

type FormSelectProps = {
  label: string;
  name: string;
  options: Option[];
};

export default function FormSelect({
  label,
  name,
  options,
}: FormSelectProps) {
  return (
    <div className="space-y-2">

      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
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
        "
      >
        <option value="">
          Select...
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}

      </select>

    </div>
  );
}