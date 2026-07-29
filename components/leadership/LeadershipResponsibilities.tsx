/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipResponsibilities
 * Version: 1.0.0
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

export type LeadershipResponsibility = {
  office: string;
  responsibilities: string[];
};

export type LeadershipResponsibilitiesProps = {
  badge: string;
  title: string;
  description: string;
  offices: LeadershipResponsibility[];
};

export default function LeadershipResponsibilities({
  badge,
  title,
  description,
  offices,
}: LeadershipResponsibilitiesProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {offices.map((office) => (
          <Card key={office.office}>
            <h3 className="text-2xl font-bold text-slate-900">
              {office.office}
            </h3>

            <ul className="mt-6 space-y-3">
              {office.responsibilities.map((item) => (
                <li
                  key={item}
                  className="leading-7 text-slate-600"
                >
                  • {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}