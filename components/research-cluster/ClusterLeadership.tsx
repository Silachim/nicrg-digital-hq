/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterLeadership
 * Version: 1.0.0
 *
 * Purpose:
 * Presents the leadership responsible for the
 * Strategic Research Cluster, including the
 * Research Director, Deputy Director (optional),
 * Cluster Secretariat, and governance philosophy.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Crown,
  UserRoundCog,
  BriefcaseBusiness,
  Mail,
  Users,
  ArrowRight,
} from "lucide-react";

type ClusterLeader = {
  name: string;
  position: string;
  credentials?: string;
  image?: string;
  biography: string;
  expertise: string[];
};

type ClusterLeadershipProps = {
  badge: string;
  title: string;
  description: string;

  director: ClusterLeader;

  deputyDirector?: ClusterLeader;

  secretariat?: ClusterLeader;

  responsibilities: string[];
};

function LeadershipCard({
  leader,
  icon: Icon,
}: {
  leader: ClusterLeader;
  icon: typeof Crown;
}) {
  return (
    <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-emerald-100">
          {leader.image ? (
            <img
              src={leader.image}
              alt={leader.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <Icon className="h-12 w-12 text-emerald-700" />
          )}
        </div>

        <h3 className="mt-6 text-2xl font-bold text-slate-900">
          {leader.name}
        </h3>

        <p className="mt-2 font-semibold text-emerald-700">
          {leader.position}
        </p>

        {leader.credentials && (
          <p className="mt-2 text-sm text-slate-500">
            {leader.credentials}
          </p>
        )}

        <p className="mt-6 leading-8 text-slate-600">
          {leader.biography}
        </p>

        {leader.expertise.length > 0 && (
          <>
            <div className="mt-8 flex items-center gap-2">
              <Users className="h-5 w-5 text-emerald-700" />

              <h4 className="font-semibold text-slate-900">
                Expertise
              </h4>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {leader.expertise.map((item) => (
                <Badge
                  key={item}
                  variant="primary"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

export default function ClusterLeadership({
  badge,
  title,
  description,
  director,
  deputyDirector,
  secretariat,
  responsibilities,
}: ClusterLeadershipProps) {
  return (
    <Section
      id="leadership"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Each Strategic Research Cluster is led by an
          experienced Research Director responsible for
          providing academic leadership, coordinating
          interdisciplinary collaboration, promoting
          research excellence, strengthening partnerships,
          and ensuring that research contributes to
          evidence-informed policy and sustainable
          national development.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        <LeadershipCard
          leader={director}
          icon={Crown}
        />

        {deputyDirector && (
          <LeadershipCard
            leader={deputyDirector}
            icon={UserRoundCog}
          />
        )}

        {secretariat && (
          <LeadershipCard
            leader={secretariat}
            icon={BriefcaseBusiness}
          />
        )}
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <Mail className="h-7 w-7 text-emerald-700" />

            <h3 className="text-2xl font-bold text-slate-900">
              Leadership Responsibilities
            </h3>
          </div>

          <div className="mt-8 space-y-5">
            {responsibilities.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3"
              >
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />

                <p className="leading-8 text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-white">
          <h3 className="text-2xl font-bold text-slate-900">
            Leadership Philosophy
          </h3>

          <p className="mt-6 leading-9 text-slate-600">
            Leadership within every Strategic Research
            Cluster is grounded in academic excellence,
            collaboration, integrity, inclusiveness,
            innovation, accountability, and service.
            Research Directors are expected to cultivate
            vibrant research communities, mentor emerging
            researchers, strengthen interdisciplinary
            partnerships, and ensure that research outputs
            generate measurable societal impact.
          </p>

          <div className="mt-8 rounded-2xl border border-emerald-200 bg-white p-6">
            <h4 className="font-semibold text-slate-900">
              Guiding Principle
            </h4>

            <p className="mt-3 italic leading-8 text-slate-600">
              "Leadership is measured not only by academic
              achievement but by the ability to inspire
              collaboration, generate knowledge, and
              translate research into meaningful change
              for society."
            </p>
          </div>
        </Card>
      </div>
    </Section>
  );
}