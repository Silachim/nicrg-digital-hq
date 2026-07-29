/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterResources
 * Version: 1.0.0
 *
 * Purpose:
 * Presents the knowledge resources, datasets,
 * policy documents, toolkits, reports,
 * educational materials, and downloadable
 * assets produced by a Strategic Research
 * Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Download,
  Database,
  BookOpen,
  FileText,
  FileSpreadsheet,
  Library,
  GraduationCap,
  FileArchive,
  ArrowRight,
} from "lucide-react";

type ResourceType =
  | "Dataset"
  | "Policy Brief"
  | "Technical Report"
  | "Toolkit"
  | "Framework"
  | "White Paper"
  | "Guide"
  | "Book"
  | "Teaching Resource"
  | "Media Resource";

type ClusterResource = {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  year: string;
  format: string;
  downloadable: boolean;
  url?: string;
};

type ClusterResourcesProps = {
  badge: string;
  title: string;
  description: string;
  resources: ClusterResource[];
};

const iconMap: Record<ResourceType, typeof Database> = {
  Dataset: Database,
  "Policy Brief": FileText,
  "Technical Report": FileSpreadsheet,
  Toolkit: FileArchive,
  Framework: Library,
  "White Paper": FileText,
  Guide: BookOpen,
  Book: Library,
  "Teaching Resource": GraduationCap,
  "Media Resource": FileArchive,
};

export default function ClusterResources({
  badge,
  title,
  description,
  resources,
}: ClusterResourcesProps) {
  return (
    <Section
      id="resources"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Every Strategic Research Cluster develops practical
          knowledge resources that support researchers,
          policymakers, educators, development partners,
          industry, civil society organizations, and
          communities. These resources transform research
          findings into actionable evidence that strengthens
          decision-making and sustainable development.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {resources.map((resource) => {
          const Icon = iconMap[resource.type];

          return (
            <Card
              key={resource.id}
              className="group h-full transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="primary">
                      {resource.type}
                    </Badge>

                    <Badge variant="secondary">
                      {resource.year}
                    </Badge>

                    <Badge variant="secondary">
                      {resource.format}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {resource.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {resource.description}
                  </p>

                  <div className="mt-8">
                    {resource.downloadable ? (
                      resource.url ? (
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
                        >
                          <Download className="h-5 w-5" />
                          Download Resource
                        </a>
                      ) : (
                        <Badge variant="secondary">
                          Download Available Soon
                        </Badge>
                      )
                    ) : (
                      <Badge variant="secondary">
                        Internal Resource
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {resources.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <Library className="mx-auto h-16 w-16 text-emerald-700" />

            <h3 className="mt-6 text-3xl font-bold text-slate-900">
              Knowledge Repository Under Development
            </h3>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-9 text-slate-600">
              This Strategic Research Cluster will publish
              datasets, policy briefs, implementation
              frameworks, technical reports, white papers,
              educational resources, books, toolkits, and
              other knowledge products to strengthen research,
              policy development, institutional capacity,
              innovation, and public engagement.
            </p>
          </Card>
        </div>
      )}

      <div className="mt-20 grid gap-8 lg:grid-cols-3">
        <Card>
          <Database className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Open Research Data
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Curated datasets and supporting documentation to
            encourage transparency, replication, and further
            interdisciplinary research.
          </p>
        </Card>

        <Card>
          <BookOpen className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Knowledge Translation
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Practical resources that transform scholarly
            evidence into accessible guidance for
            policymakers, practitioners, educators, and
            development partners.
          </p>
        </Card>

        <Card>
          <GraduationCap className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Capacity Development
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Training manuals, implementation toolkits,
            learning resources, and best-practice guides that
            strengthen institutional and professional
            capacities.
          </p>
        </Card>
      </div>

      <div className="mt-20 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <h3 className="text-3xl font-bold">
          From Knowledge Creation to Knowledge Sharing
        </h3>

        <p className="mx-auto mt-6 max-w-5xl text-lg leading-9 text-emerald-50">
          NICRG is committed to responsible knowledge
          dissemination through open science, evidence
          translation, interdisciplinary collaboration, and
          accessible research resources that enable informed
          decision-making and sustainable national
          development.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 font-semibold">
          Explore Resources

          <ArrowRight className="h-5 w-5" />
        </div>
      </div>
    </Section>
  );
}