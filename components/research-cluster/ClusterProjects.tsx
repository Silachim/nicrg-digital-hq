/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterProjects
 * Version: 1.0.0
 *
 * Purpose:
 * Displays flagship, ongoing, completed, and
 * pipeline projects within a Strategic
 * Research Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/dashboard/StatusBadge";

import {
  FolderKanban,
  CalendarDays,
  Users,
  Landmark,
  ArrowRight,
} from "lucide-react";

type ClusterProject = {
  id: string;
  title: string;
  summary: string;

  status:
    | "Planned"
    | "Active"
    | "Growing"
    | "Completed";

  timeline: string;

  partners: string[];

  thematicArea: string;
};

type ClusterProjectsProps = {
  badge: string;

  title: string;

  description: string;

  projects: ClusterProject[];
};

export default function ClusterProjects({
  badge,
  title,
  description,
  projects,
}: ClusterProjectsProps) {
  return (
    <Section
      id="projects"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Each Strategic Research Cluster develops,
          coordinates, and implements research projects
          addressing emerging national priorities,
          interdisciplinary challenges, and evidence-
          informed policy development.
        </p>
      </div>

      <div className="mt-16 space-y-8">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
              {/* Left */}

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="primary">
                    {project.thematicArea}
                  </Badge>

                  <StatusBadge
                    status={project.status}
                  />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-6 leading-9 text-slate-600">
                  {project.summary}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-emerald-700">
                  <ArrowRight className="h-5 w-5" />

                  Research Project
                </div>
              </div>

              {/* Right */}

              <div className="rounded-3xl bg-slate-50 p-6">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-5 w-5 text-emerald-700" />

                      <span className="font-semibold text-slate-900">
                        Timeline
                      </span>
                    </div>

                    <p className="mt-2 text-slate-600">
                      {project.timeline}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-700" />

                      <span className="font-semibold text-slate-900">
                        Collaborators
                      </span>
                    </div>

                    <p className="mt-2 text-slate-600">
                      {project.partners.length}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <Landmark className="h-5 w-5 text-purple-700" />

                      <span className="font-semibold text-slate-900">
                        Partners
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.partners.map((partner) => (
                        <Badge
                          key={partner}
                          variant="secondary"
                        >
                          {partner}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <FolderKanban className="mx-auto h-14 w-14 text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Research Portfolio Under Development
            </h3>

            <p className="mx-auto mt-5 max-w-3xl leading-9 text-slate-600">
              Flagship research projects will be announced
              as each Strategic Research Cluster commences
              collaborative research programmes with
              universities, government agencies,
              development organizations, industry, and
              community partners.
            </p>
          </Card>
        </div>
      )}
    </Section>
  );
}