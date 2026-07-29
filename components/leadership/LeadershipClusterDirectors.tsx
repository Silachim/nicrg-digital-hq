/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipClusterDirectors
 * Version: 1.0.0
 *
 * Purpose:
 * Introduces the five Research Directors who
 * provide academic leadership for NICRG's
 * interdisciplinary research clusters.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import LeadershipProfileCard from "./LeadershipProfileCard";

import type { LeadershipClusterProps } from "./types";

export default function LeadershipClusterDirectors({
  badge,
  title,
  description,
  clusters,
}: LeadershipClusterProps) {
  return (
    <Section
      id="cluster-directors"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="space-y-16 mt-16">
        {clusters.map((cluster) => (
          <Card key={cluster.id}>
            <div className="text-center">
              <Badge variant="primary">
                {cluster.name}
              </Badge>

              <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
                {cluster.description}
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-md">
              <LeadershipProfileCard
                member={cluster.director}
              />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}