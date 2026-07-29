/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterPartnerships
 * Version: 1.0.0
 *
 * Purpose:
 * Showcases strategic partnerships that
 * strengthen research, innovation, funding,
 * policy engagement, and knowledge exchange
 * within a Strategic Research Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Building2,
  Globe2,
  Landmark,
  GraduationCap,
  BriefcaseBusiness,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

type ClusterPartner = {
  id: string;

  name: string;

  category:
    | "University"
    | "Government"
    | "Industry"
    | "NGO"
    | "Development Partner"
    | "International Organization";

  description: string;

  collaborationAreas: string[];
};

type ClusterPartnershipsProps = {
  badge: string;

  title: string;

  description: string;

  partners: ClusterPartner[];
};

const categoryIcons = {
  University: GraduationCap,

  Government: Landmark,

  Industry: BriefcaseBusiness,

  NGO: HeartHandshake,

  "Development Partner": Globe2,

  "International Organization": Building2,
};

export default function ClusterPartnerships({
  badge,
  title,
  description,
  partners,
}: ClusterPartnershipsProps) {
  return (
    <Section
      id="partnerships"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Strong partnerships are central to NICRG's
          research philosophy. Every Strategic Research
          Cluster actively collaborates with universities,
          governments, industry, civil society,
          development organizations, and international
          institutions to transform research into
          sustainable societal impact.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {partners.map((partner) => {
          const Icon = categoryIcons[partner.category];

          return (
            <Card
              key={partner.id}
              className="group h-full transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {partner.name}
                    </h3>

                    <Badge variant="primary">
                      {partner.category}
                    </Badge>
                  </div>

                  <p className="mt-5 leading-8 text-slate-600">
                    {partner.description}
                  </p>

                  <div className="mt-8">
                    <h4 className="font-semibold text-slate-900">
                      Collaboration Areas
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {partner.collaborationAreas.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700 transition-all group-hover:gap-3">
                    <span>Strategic Collaboration</span>

                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {partners.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <Building2 className="mx-auto h-14 w-14 text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Partnership Network Under Development
            </h3>

            <p className="mx-auto mt-5 max-w-4xl leading-9 text-slate-600">
              Each Strategic Research Cluster is actively
              developing collaborations with higher
              education institutions, government
              ministries, development agencies, private
              organizations, civil society groups,
              professional associations, and international
              partners to strengthen interdisciplinary
              research, policy engagement, innovation,
              capacity building, and sustainable national
              development.
            </p>
          </Card>
        </div>
      )}

      <div className="mx-auto mt-20 max-w-6xl rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <h3 className="text-3xl font-bold">
          Building Research Through Collaboration
        </h3>

        <p className="mx-auto mt-6 max-w-4xl text-lg leading-9 text-emerald-50">
          NICRG believes that the most impactful research
          emerges through multidisciplinary collaboration,
          institutional partnerships, shared expertise,
          and meaningful engagement with policymakers,
          practitioners, industries, and communities.
          Every Strategic Research Cluster is designed to
          serve as a collaborative platform that connects
          knowledge with action.
        </p>
      </div>
    </Section>
  );
}