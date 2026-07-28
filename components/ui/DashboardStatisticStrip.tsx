/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Component: DashboardStatisticStrip
 * Version: 2.0.0
 *
 * Purpose:
 * Displays a responsive strip of institutional statistics.
 *
 * Used In:
 * • Executive Dashboard
 * • Research Dashboard
 * • Governance Dashboard
 * • Membership Dashboard
 * • Publications Dashboard
 * • Annual Reports
 *
 * --------------------------------------------------------
 */

import { ReactNode } from "react";

export type DashboardStatistic = {
  value: string | number;

  label: string;

  subtitle?: string;

  icon?: ReactNode;
};

type DashboardStatisticStripProps = {
  stats?: readonly DashboardStatistic[];

  className?: string;
};

export default function DashboardStatisticStrip({
  stats = [],
  className = "",
}: DashboardStatisticStripProps) {
  return (
    <div
      className={[
        "grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm",
        "sm:grid-cols-2",
        "xl:grid-cols-4",
        className,
      ].join(" ")}
    >
      {stats.map((stat, index) => (
        <div
          key={`${stat.label}-${index}`}
          className={[
            "text-center",
            index < stats.length - 1
              ? "xl:border-r xl:border-slate-200"
              : "",
          ].join(" ")}
        >
          {stat.icon && (
            <div className="mb-4 flex justify-center">
              {stat.icon}
            </div>
          )}

          <div className="text-4xl font-extrabold text-emerald-700">
            {stat.value}
          </div>

          <div className="mt-2 text-lg font-semibold text-slate-900">
            {stat.label}
          </div>

          {stat.subtitle && (
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {stat.subtitle}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}