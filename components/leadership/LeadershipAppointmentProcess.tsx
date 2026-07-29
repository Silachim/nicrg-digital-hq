/**
 * --------------------------------------------------------
 * NICRG Leadership Module
 * Component: LeadershipAppointmentProcess
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

export type AppointmentStep = {
  step: number;
  title: string;
  description: string;
};

export type LeadershipAppointmentProcessProps = {
  badge: string;
  title: string;
  description: string;
  steps: AppointmentStep[];
};

export default function LeadershipAppointmentProcess({
  badge,
  title,
  description,
  steps,
}: LeadershipAppointmentProcessProps) {
  return (
    <Section background="white">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 space-y-6">
        {steps.map((step) => (
          <Card key={step.step}>
            <div className="flex gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                {step.step}
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-8 text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}