"use client";

type Option = {
  label: string;
  value: string;
};

type FormRadioProps = {
  label: string;
  name: string;
  options: Option[];
};

export default function FormRadio({
  label,
  name,
  options,
}: FormRadioProps) {
  return (
    <div className="space-y-4">

      <h4 className="font-semibold text-slate-700">
        {label}
      </h4>

      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-center gap-3"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
          />

          {option.label}

        </label>
      ))}

    </div>
  );
}