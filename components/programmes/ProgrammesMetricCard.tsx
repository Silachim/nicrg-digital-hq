/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Programmes Component
 * Component: ProgrammesMetricCard
 * Version: 1.1.0
 *
 * Purpose:
 * Displays programme statistics,
 * performance indicators,
 * and institutional metrics.
 *
 * --------------------------------------------------------
 */

import Card from "@/components/ui/Card";

export type ProgrammesMetricCardProps = {
  value: string | number;

  label: string;

  description?: string | undefined;

  className?: string | undefined;
};

export default function ProgrammesMetricCard({
  value,
  label,
  description,
  className = "",
}: ProgrammesMetricCardProps) {
  return (
    <Card className={`text-center ${className}`}>
      <div className="text-4xl font-extrabold text-emerald-700">
        {value}
      </div>

      <h3 className="mt-4 text-xl font-bold text-slate-900">
        {label}
      </h3>

      {description && (
        <p className="mt-3 leading-7 text-slate-600">
          {description}
        </p>
      )}
    </Card>
  );
}