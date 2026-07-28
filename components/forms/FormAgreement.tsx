"use client";

type FormAgreementProps = {
  name?: string;
};

export default function FormAgreement({
  name = "agreement",
}: FormAgreementProps) {
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">

      <label className="flex items-start gap-4">

        <input
          type="checkbox"
          name={name}
          required
          className="mt-1 h-5 w-5 rounded border-slate-300"
        />

        <span className="text-sm leading-7 text-slate-600">

          I certify that the information provided in this application is
          accurate and complete. I understand that NICRG may verify the
          information submitted and may contact me for additional
          documentation where necessary.

        </span>

      </label>

    </div>
  );
}