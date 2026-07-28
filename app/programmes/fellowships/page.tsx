import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import {
  Award,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const fellowships = [
  "Doctoral Fellows",
  "Postdoctoral Fellows",
  "Policy Fellows",
  "Visiting Scholars",
  "Research Associates",
  "International Fellows",
];

export default function FellowshipsPage() {
  return (
    <>
      {/* Hero */}

      <Section background="emerald">
        <SectionHeader
          badge="Programmes"
          title="Research Fellowships"
          description="Supporting outstanding scholars through collaborative research, mentorship, and interdisciplinary innovation."
        />
      </Section>

      {/* Fellowship Categories */}

      <Section background="white">
        <SectionHeader
          badge="Opportunities"
          title="Future Fellowship Programmes"
          description="NICRG is developing competitive fellowship programmes supporting African and international scholars."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {fellowships.map((item) => (
            <Card key={item}>
              <Award className="h-10 w-10 text-emerald-700" />

              <h3 className="mt-6 text-xl font-bold">
                {item}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Fellowship opportunities will foster interdisciplinary research,
                leadership, professional development, and global collaboration.
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}

      <Section background="slate">
        <div className="mx-auto max-w-4xl text-center">
          <GraduationCap className="mx-auto h-16 w-16 text-emerald-700" />

          <h2 className="mt-8 text-4xl font-bold text-slate-900">
            Become a NICRG Fellow
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-600">
            Our fellowship programmes are designed to support emerging and
            established scholars through collaborative research, mentorship,
            international partnerships, and evidence-driven innovation that
            addresses Africa&apos;s development priorities.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact">
              Register Your Interest
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              href="/programmes"
              variant="secondary"
            >
              Explore Programmes
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}