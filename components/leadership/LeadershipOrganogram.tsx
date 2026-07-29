/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipOrganogram
 * Version: 1.0.0
 *
 * Purpose:
 * Displays the institutional leadership
 * hierarchy of NICRG in an interactive,
 * responsive organizational chart.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type { LeadershipOrganogramProps } from "./types";

function OrganogramCard({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <Card className="text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Badge variant="primary">
        {title}
      </Badge>

      {description && (
        <p className="mt-5 leading-7 text-slate-600">
          {description}
        </p>
      )}
    </Card>
  );
}

export default function LeadershipOrganogram({
  badge,
  title,
  description,
}: LeadershipOrganogramProps) {
  return (
    <Section
      id="leadership-organogram"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-16 max-w-7xl">

        {/* Board */}

        <div className="flex justify-center">
          <div className="w-full max-w-sm">
            <OrganogramCard
              title="Board of Trustees"
              description="Provides governance, oversight, strategic direction, accountability, and institutional stewardship."
            />
          </div>
        </div>

        <div className="mx-auto h-10 w-px bg-slate-300" />

        {/* President */}

        <div className="flex justify-center">
          <div className="w-full max-w-sm">
            <OrganogramCard
              title="President / Coordinator"
              description="Leads the organization and implements the strategic vision approved by the Board."
            />
          </div>
        </div>

        <div className="mx-auto h-10 w-px bg-slate-300" />

        {/* Executive */}

        <div className="grid gap-6 md:grid-cols-4">

          <OrganogramCard
            title="Vice Coordinator"
            description="Institutional coordination"
          />

          <OrganogramCard
            title="Secretary"
            description="Administration & governance"
          />

          <OrganogramCard
            title="Finance Director"
            description="Financial stewardship"
          />

          <OrganogramCard
            title="Communications Officer"
            description="Public engagement & media"
          />

        </div>

        <div className="mx-auto my-10 h-10 w-px bg-slate-300" />

        {/* Research */}

        <div className="text-center">
          <h3 className="text-3xl font-bold text-slate-900">
            Research Leadership
          </h3>

          <p className="mt-4 text-slate-600">
            Five interdisciplinary research clusters coordinate NICRG's
            scholarly activities.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-5">

          <OrganogramCard
            title="Cluster A"
            description="Human Capital & Education"
          />

          <OrganogramCard
            title="Cluster B"
            description="Health, Security & Social Development"
          />

          <OrganogramCard
            title="Cluster C"
            description="Innovation, Technology & Environment"
          />

          <OrganogramCard
            title="Cluster D"
            description="Economy, Enterprise & Governance"
          />

          <OrganogramCard
            title="Cluster E"
            description="Community Development"
          />

        </div>

        <div className="mx-auto my-10 h-10 w-px bg-slate-300" />

        {/* Support Offices */}

        <div className="grid gap-6 md:grid-cols-2">

          <OrganogramCard
            title="Publications Editor"
            description="Scholarly publishing"
          />

          <OrganogramCard
            title="Conference Chair"
            description="Academic programmes and conferences"
          />

        </div>

        <div className="mx-auto my-10 h-10 w-px bg-slate-300" />

        {/* Community */}

        <div className="flex justify-center">

          <div className="w-full max-w-sm">
            <OrganogramCard
              title="Community Development Officer"
              description="Community engagement, outreach, partnerships, and impact."
            />
          </div>

        </div>

      </div>
    </Section>
  );
}