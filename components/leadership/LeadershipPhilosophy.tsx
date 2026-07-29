/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipPhilosophy
 * Version: 2.0.0
 *
 * Purpose:
 * Presents the philosophy that guides NICRG's
 * leadership culture, stewardship, accountability,
 * collaboration, and institutional excellence.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

import type { LeadershipPhilosophyProps } from "./types";

export default function LeadershipPhilosophy({
  badge,
  title,
  description,
  principles,
}: LeadershipPhilosophyProps) {
  return (
    <Section
      id="leadership-philosophy"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      {/* Philosophy Statement */}

      <div className="mx-auto mt-12 max-w-5xl rounded-3xl border border-emerald-100 bg-emerald-50 px-10 py-12">
        <h2 className="text-3xl font-bold text-slate-900">
          Leadership as Service
        </h2>

        <p className="mt-6 text-lg leading-9 text-slate-700">
          NICRG believes that leadership is a responsibility rather than a
          position. Every leadership role exists to strengthen research,
          support collaboration, uphold institutional integrity, empower
          members, and advance evidence-informed solutions that contribute to
          sustainable national development.
        </p>
      </div>

      {/* Guiding Principles */}

      <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {principles.map((principle) => (
          <Card
            key={principle.title}
            className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-2xl font-bold text-slate-900">
              {principle.title}
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              {principle.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}