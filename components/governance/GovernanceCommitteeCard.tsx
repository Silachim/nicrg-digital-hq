/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Governance Component
 * Component: GovernanceCommitteeCard
 * Version: 3.1.0
 *
 * Purpose:
 * Displays a governance committee,
 * its mandate, leadership,
 * membership, and navigation.
 *
 * Uses centralized governance types.
 *
 * --------------------------------------------------------
 */

import type { ReactNode } from "react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  UsersRound,
  ArrowRight,
} from "lucide-react";

import type {
  CommitteeStatus,
} from "./types";


export type CommitteeChair = {
  name: string;
  title?: string;
};


export type GovernanceCommitteeCardProps = {
  committeeName: string;

  mandate: string;

  chair?: CommitteeChair;

  memberCount?: number;

  status?: CommitteeStatus;

  icon?: ReactNode;

  href?: string;

  buttonLabel?: string;

  variant?:
    | "default"
    | "compact"
    | "executive";

  className?: string;
};


export default function GovernanceCommitteeCard({
  committeeName,
  mandate,
  chair,
  memberCount,
  status,
  icon,
  href,
  buttonLabel = "View Committee",
  variant = "default",
  className = "",
}: GovernanceCommitteeCardProps) {

 const statusVariant: Record<
  CommitteeStatus,
  "success" | "warning" | "secondary" | "neutral"
> = {
  Active: "success",
  Planned: "warning",
  Completed: "neutral",
  Building: "secondary",
  Inactive: "neutral",
};


  return (
    <Card
      className={`group flex h-full flex-col ${className}`}
      variant={
        variant === "executive"
          ? "executive"
          : "default"
      }
    >

      <div className="flex items-start justify-between gap-4">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition-transform duration-300 group-hover:scale-110">

          {icon ?? (
            <UsersRound className="h-8 w-8" />
          )}

        </div>


        {status && (
          <Badge
            variant={statusVariant[status]}
          >
            {status}
          </Badge>
        )}

      </div>


      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {committeeName}
      </h3>


      <p className="mt-5 flex-1 leading-8 text-slate-600">
        {mandate}
      </p>


      {(chair || memberCount !== undefined) && (

        <div className="mt-6 border-t border-slate-200 pt-6">

          <dl className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 text-sm">

            {chair && (
              <>
                <dt className="font-semibold text-slate-700">
                  Chair
                </dt>

                <dd className="text-slate-600">
                  {chair.name}

                  {chair.title && (
                    <div className="text-xs text-slate-500">
                      {chair.title}
                    </div>
                  )}

                </dd>
              </>
            )}


            {memberCount !== undefined && (

              <>
                <dt className="font-semibold text-slate-700">
                  Members
                </dt>

                <dd className="text-slate-600">
                  {memberCount}
                </dd>
              </>

            )}

          </dl>

        </div>

      )}


      {href && (

        <div className="mt-auto pt-8">

          <Button
            href={href}
            variant="secondary"
            className="inline-flex items-center gap-2"
          >

            {buttonLabel}

            <ArrowRight className="h-4 w-4" />

          </Button>

        </div>

      )}

    </Card>
  );
}