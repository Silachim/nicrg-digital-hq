import Link from "next/link";

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  Users,
  GraduationCap,
  Landmark,
  HeartPulse,
  Cpu,
  ArrowRight,
  BookOpen,
  Handshake,
  FileText,
  Briefcase,
  Globe,
  Microscope,
  GraduationCap as StudentIcon,
} from "lucide-react";

const clusters = [
  {
    slug: "human-capital-education",
    title: "Human Capital & Education",
    icon: GraduationCap,
    description:
      "Advancing research in education systems, human capital development, lifelong learning, curriculum innovation, workforce development, and educational policy.",
    areas: 10,
    projects: 18,
  },
  {
    slug: "health-security-social-development",
    title: "Health, Security & Social Development",
    icon: HeartPulse,
    description:
      "Strengthening health systems, public health, social protection, peacebuilding, resilience, and inclusive social development.",
    areas: 9,
    projects: 15,
  },
  {
    slug: "innovation-technology-environment",
    title: "Innovation, Technology & Environment",
    icon: Cpu,
    description:
      "Driving innovation through emerging technologies, digital transformation, responsible AI, environmental sustainability, and climate resilience.",
    areas: 11,
    projects: 20,
  },
  {
    slug: "economy-enterprise-governance",
    title: "Economy, Enterprise & Governance",
    icon: Landmark,
    description:
      "Generating evidence that supports economic growth, entrepreneurship, governance reform, institutional development, and public policy.",
    areas: 8,
    projects: 14,
  },
  {
    slug: "community-development",
    title: "Community Development",
    icon: Users,
    description:
      "Promoting locally driven development through community engagement, inclusion, social innovation, rural transformation, and sustainable livelihoods.",
    areas: 7,
    projects: 12,
  },
];

const collaborationAreas = [
  {
    title: "Collaborative Research",
    icon: Microscope,
  },
  {
    title: "Joint Publications",
    icon: FileText,
  },
  {
    title: "Grant Development",
    icon: Briefcase,
  },
  {
    title: "Capacity Building",
    icon: GraduationCap,
  },
  {
    title: "Policy Dialogue",
    icon: Handshake,
  },
  {
    title: "Research Seminars",
    icon: BookOpen,
  },
  {
    title: "Student Mentorship",
    icon: StudentIcon,
  },
  {
    title: "International Partnerships",
    icon: Globe,
  },
];

export default function ResearchClustersPage() {
  return (
    <>
      <Section background="emerald">
        <SectionHeader
          badge="Collaborative Research"
          title="NICRG Strategic Research Clusters"
          description="Our Strategic Research Clusters provide interdisciplinary platforms that connect researchers, practitioners, policymakers, communities, and development partners to generate evidence, influence policy, and address complex societal challenges."
        />
      </Section>

      <Section background="white">
        <SectionHeader
          badge="Strategic Research Clusters"
          title="Explore Our Research Clusters"
          description="Each Strategic Research Cluster serves as a hub for collaborative research, knowledge exchange, grant development, publications, innovation, and policy engagement."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {clusters.map((cluster) => {
            const Icon = cluster.icon;

            return (
              <Link
                key={cluster.slug}
                href={`/research/clusters/${cluster.slug}`}
              >
                <Card className="group h-full cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

                  <Icon className="h-10 w-10 text-emerald-700" />

                  <h3 className="mt-6 text-2xl font-bold">
                    {cluster.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {cluster.description}
                  </p>

                  <div className="mt-8 flex justify-between border-t border-slate-200 pt-6">

                    <div>
                      <p className="text-xl font-bold">
                        {cluster.areas}
                      </p>

                      <p className="text-sm text-slate-500">
                        Research Areas
                      </p>
                    </div>

                    <div>
                      <p className="text-xl font-bold">
                        {cluster.projects}
                      </p>

                      <p className="text-sm text-slate-500">
                        Projects
                      </p>
                    </div>

                  </div>

                  <div className="mt-8 flex items-center font-semibold text-emerald-700">

                    Explore Cluster

                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

                  </div>

                </Card>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section background="slate">
        <SectionHeader
          badge="How Our Clusters Operate"
          title="Building Knowledge Through Collaboration"
          description="NICRG Strategic Research Clusters foster interdisciplinary collaboration between universities, research institutes, government agencies, industry, civil society organisations, development partners, and communities."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {collaborationAreas.map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title}>
                <Icon className="h-8 w-8 text-emerald-700" />

                <h3 className="mt-5 font-bold">
                  {item.title}
                </h3>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section background="white">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="primary">
            Join a Research Cluster
          </Badge>

          <h2 className="mt-6 text-4xl font-bold">
            Collaborate With Leading Researchers
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            NICRG welcomes researchers, graduate students,
            practitioners, institutions, government agencies,
            industry partners, and development organisations
            interested in advancing interdisciplinary research
            and sustainable development.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <Button href="/membership">
              Become a Member
            </Button>

            <Button
              href="/contact"
              variant="secondary"
            >
              Contact Us

              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}