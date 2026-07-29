/**
 * --------------------------------------------------------
 * NICRG Leadership Module
 * Component: LeadershipCommittees
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

export type LeadershipCommittee = {
  name: string;
  purpose: string;
};

export type LeadershipCommitteesProps = {
  badge: string;
  title: string;
  description: string;
  committees: LeadershipCommittee[];
};

export default function LeadershipCommittees({
  badge,
  title,
  description,
  committees,
}: LeadershipCommitteesProps) {
  return (
    <Section background="slate">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {committees.map((committee) => (
          <Card key={committee.name}>
            <h3 className="text-xl font-bold text-slate-900">
              {committee.name}
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              {committee.purpose}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}