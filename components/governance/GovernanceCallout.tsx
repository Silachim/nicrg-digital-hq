/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceCallout
 * Version: 2.0.0
 * --------------------------------------------------------
 */

import { ReactNode } from "react";
import Link from "next/link";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  ShieldCheck,
} from "lucide-react";

type Button = {
  label: string;
  href: string;
};

type GovernanceCalloutProps = {
  title: string;

  description: string;

  badge?: string;

  icon?: ReactNode;

  className?: string;

  primaryButton?: Button;

  secondaryButton?: Button;
};

export default function GovernanceCallout({
  title,
  description,
  badge,
  icon,
  className = "",
  primaryButton,
  secondaryButton,
}: GovernanceCalloutProps) {
  return (
    <Card
      className={`border-l-4 border-l-emerald-600 ${className}`}
    >
      <div className="flex items-start gap-6">

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          {icon ?? (
            <ShieldCheck className="h-8 w-8" />
          )}
        </div>

        <div className="flex-1">

          {badge && (
            <Badge variant="primary">
              {badge}
            </Badge>
          )}

          <h3 className="mt-4 text-2xl font-bold text-slate-900">
            {title}
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            {description}
          </p>

          {(primaryButton || secondaryButton) && (
            <div className="mt-8 flex flex-wrap gap-4">

              {primaryButton && (
                <Link
                  href={primaryButton.href}
                  className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
                >
                  {primaryButton.label}
                </Link>
              )}

              {secondaryButton && (
                <Link
                  href={secondaryButton.href}
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:border-emerald-700 hover:text-emerald-700"
                >
                  {secondaryButton.label}
                </Link>
              )}

            </div>
          )}

        </div>

      </div>
    </Card>
  );
}