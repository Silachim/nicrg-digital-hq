import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

import {
  Globe,
  Presentation,
  ArrowRight,
} from "lucide-react";

const events = [
  "Annual Conference",
  "Policy Dialogue",
  "Research Symposium",
  "Executive Roundtable",
  "Innovation Summit",
  "Regional Workshops",
];

export default function ConferencesPage() {
  return (
    <>
      {/* Hero */}

      <Section background="emerald">
        <SectionHeader
          badge="Programmes"
          title="Conferences & Events"
          description="NICRG creates platforms for scholarly dialogue, knowledge exchange, innovation, and policy engagement."
        />
      </Section>

      {/* Conference Categories */}

      <Section background="white">
        <SectionHeader
          badge="Academic Engagement"
          title="Convening Ideas that Matter"
          description="Our conferences promote interdisciplinary collaboration and evidence-informed development."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <Card key={event}>
              <Presentation className="h-10 w-10 text-emerald-700" />

              <h3 className="mt-6 text-xl font-bold">{event}</h3>

              <p className="mt-4 leading-8 text-slate-600">
                Bringing together researchers, governments, development
                partners, civil society, industry, and communities to exchange
                ideas and develop evidence-informed solutions.
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}

      <Section background="slate">
        <div className="mx-auto max-w-4xl text-center">
          <Globe className="mx-auto h-16 w-16 text-emerald-700" />

          <h2 className="mt-8 text-4xl font-bold text-slate-900">
            Join the Conversation
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-600">
            NICRG conferences provide opportunities for researchers,
            policymakers, development practitioners, students, and institutional
            partners to share knowledge, build collaborations, and shape
            evidence-based solutions for sustainable development.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact">
              Register Your Interest
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button href="/publications" variant="secondary">
              Explore Publications
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}