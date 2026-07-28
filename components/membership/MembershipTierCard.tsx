/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Membership Component
 * Component: MembershipTierCard
 * Version: 3.0.0
 *
 * Purpose:
 * Displays an individual NICRG membership
 * option including benefits, annual
 * contribution (where applicable),
 * and application CTA.
 *
 * This component is presentation-only.
 * --------------------------------------------------------
 */

import type { ReactNode } from "react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  CheckCircle2,
  ArrowRight,
  UserRound,
} from "lucide-react";

import type { MembershipOption } from "./types";

type MembershipTierCardProps = MembershipOption & {
  icon?: ReactNode;
  className?: string;
};

export default function MembershipTierCard({
  title,
  description,
  benefits,
  annualFee,
  badge,
  icon,
  href,
  className = "",
}: MembershipTierCardProps) {
  return (
    <Card
      className={`flex h-full flex-col ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          {icon ?? (
            <UserRound className="h-8 w-8" />
          )}
        </div>

        {badge && (
          <Badge variant="primary">
            {badge}
          </Badge>
        )}
      </div>

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      {annualFee && (
        <p className="mt-2 text-lg font-semibold text-emerald-700">
          {annualFee}
        </p>
      )}

      <p className="mt-5 flex-1 leading-8 text-slate-600">
        {description}
      </p>

      <div className="mt-8 space-y-4">
        {benefits.map((benefit) => (
          <div
            key={benefit}
            className="flex items-start gap-3"
          >
            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />

            <span className="leading-7 text-slate-700">
              {benefit}
            </span>
          </div>
        ))}
      </div>

      {href && (
        <div className="mt-auto pt-10">
          <Button
            href={href}
            variant="primary"
            className="inline-flex items-center gap-2"
          >
            Apply for Membership

            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </Card>
  );
}