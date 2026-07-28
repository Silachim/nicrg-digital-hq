"use client";

type Props = {
  reference: string;
};

export default function ApplicationReference({
  reference,
}: Props) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">

      <p className="text-sm uppercase tracking-widest text-slate-500">
        Reference Number
      </p>

      <h2 className="mt-3 text-3xl font-bold text-emerald-700">
        {reference}
      </h2>

    </div>
  );
}