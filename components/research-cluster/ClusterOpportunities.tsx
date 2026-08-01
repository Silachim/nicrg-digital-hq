/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterOpportunities
 * Version: 1.0.0
 *
 * Purpose:
 * Showcases opportunities for researchers,
 * students, institutions, policymakers,
 * industry partners, and communities to
 * engage with a Strategic Research Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  GraduationCap,
  BriefcaseBusiness,
  Users,
  Handshake,
  Landmark,
  DollarSign,
  ArrowRight,
  BookOpen,
  Building2,
  HeartHandshake,
  CircleHelp,
  Microscope,
} from "lucide-react";

type Opportunity = {
  id: string;

  title: string;

  category: string;

  description: string;

  eligibility: string;

  status: "Open" | "Upcoming" | "Planned";
};

type ClusterOpportunitiesProps = {
  badge: string;

  title: string;

  description: string;

  opportunities: Opportunity[];
};

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Research Fellowship": GraduationCap,

  "Postdoctoral Fellowship": GraduationCap,

  "Graduate Research": Users,

  Internship: BriefcaseBusiness,

  Collaboration: Handshake,

  Consultancy: Landmark,

  "Research Grant": DollarSign,

  Volunteer: Users,

  // New categories used across NICRG

  "Research Partnership": Handshake,

  Funding: DollarSign,

  "Academic Exchange": Building2,

  Students: GraduationCap,

  Training: BookOpen,

  Policy: Landmark,

  Workshop: BookOpen,

  Seminar: BookOpen,

  Conference: Users,

  Innovation: Microscope,

  CapacityBuilding: GraduationCap,

  CommunityEngagement: HeartHandshake,
};

const statusColors: Record<string, "emerald" | "amber" | "blue"> = {
  Open: "emerald",

  Upcoming: "amber",

  Planned: "blue",
};
export default function ClusterOpportunities({
  badge,
  title,
  description,
  opportunities,
}: ClusterOpportunitiesProps) {
  return (
    <Section
      id="opportunities"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          NICRG welcomes researchers, universities,
          government agencies, industries, students,
          development organizations, and communities to
          participate in collaborative research,
          innovation, policy engagement, and capacity
          development across every Strategic Research
          Cluster.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {opportunities.map((item) => {
          const Icon =
  categoryIcons[item.category] ?? CircleHelp;

          return (
            <Card
              key={item.id}
              className="group transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="primary">
                      {item.category}
                    </Badge>

                    <Badge
  variant={statusColors[item.status] ?? "blue"}
>
                      {item.status}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-8 rounded-2xl bg-slate-50 p-5">
                    <h4 className="font-semibold text-slate-900">
                      Eligibility
                    </h4>

                    <p className="mt-3 leading-8 text-slate-600">
                      {item.eligibility}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700 transition-all group-hover:gap-3">
                    <span>Learn More</span>

                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {opportunities.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <GraduationCap className="mx-auto h-16 w-16 text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Opportunities Coming Soon
            </h3>

            <p className="mx-auto mt-6 max-w-4xl leading-9 text-slate-600">
              Recruitment for research fellows,
              postdoctoral scholars, graduate
              researchers, interns, volunteers,
              consultants, collaborators, and funded
              research projects will be announced as
              NICRG expands its research programmes and
              strategic partnerships.
            </p>
          </Card>
        </div>
      )}

      <div className="mt-20 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <h3 className="text-3xl font-bold">
          Join Our Research Community
        </h3>

        <p className="mx-auto mt-6 max-w-5xl text-lg leading-9 text-emerald-50">
          Whether you are an established scholar,
          policymaker, graduate student, development
          practitioner, entrepreneur, industry leader,
          or community advocate, NICRG provides
          opportunities to collaborate in producing
          rigorous research that addresses Nigeria's
          most pressing development challenges and
          contributes to global knowledge.
        </p>
      </div>
    </Section>
  );
}