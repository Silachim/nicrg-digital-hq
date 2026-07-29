/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Component
 * Component: ResearchClusterCard
 * Version: 2.0.0
 *
 * Purpose:
 * Displays a Strategic Research Cluster with
 * a preview of its research areas.
 * --------------------------------------------------------
 */

import { ReactNode } from "react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

import { ArrowRight } from "lucide-react";

type ResearchClusterCardProps = {
  cluster: string;

  shortName: string;

  description: string;

  director?: string;

  researchAreas: readonly string[];

  icon: ReactNode;

  accentColor?: string;

  href?: string;
};

export default function ResearchClusterCard({
  cluster,
  shortName,
  description,
  director = "Vacant",
  researchAreas,
  icon,
  accentColor = "bg-emerald-100 text-emerald-700",
  href,
}: ResearchClusterCardProps) {
  const previewAreas = researchAreas.slice(0, 6);

  const remaining = researchAreas.length - previewAreas.length;

  return (
    <Card className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className={[
          "flex h-16 w-16 items-center justify-center rounded-2xl",
          accentColor,
        ].join(" ")}
      >
        {icon}
      </div>

      <div className="mt-8">
        <Badge variant="primary">{shortName}</Badge>

        <h3 className="mt-4 text-2xl font-bold leading-tight text-slate-900">
          {cluster}
        </h3>

        <p className="mt-3 text-sm font-medium text-emerald-700">
          Research Director: {director}
        </p>

        <p className="mt-5 leading-8 text-slate-600">
          {description}
        </p>
      </div>

      <div className="mt-8 flex-1">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Research Areas
        </h4>

        <ul className="space-y-2">
          {previewAreas.map((area) => (
            <li
              key={area}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />

              <span>{area}</span>
            </li>
          ))}
        </ul>

        {remaining > 0 && (
          <p className="mt-4 text-sm font-semibold text-emerald-700">
            +{remaining} more research areas
          </p>
        )}
      </div>

      <div className="mt-8">
        {href ? (
          <Button
            href={href}
            variant="secondary"
            className="group inline-flex items-center gap-2"
          >
            Explore Cluster

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        ) : (
          <div className="inline-flex items-center gap-2 font-semibold text-emerald-700">
            Explore Cluster

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        )}
      </div>
    </Card>
  );
}