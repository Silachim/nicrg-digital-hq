import { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
};

export default function FormSectionCard({
  title,
  description,
  icon,
  children,
}: Props) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="mb-8 flex items-center gap-3">

        {icon}

        <div>

          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          {description && (
            <p className="text-slate-500">
              {description}
            </p>
          )}

        </div>

      </div>

      {children}

    </section>
  );
}