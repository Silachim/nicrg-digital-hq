/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterPublications
 * Version: 1.0.0
 *
 * Purpose:
 * Displays scholarly outputs, policy documents,
 * technical reports, datasets, books, and other
 * knowledge products generated within a Strategic
 * Research Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  BookOpen,
  FileText,
  FileSpreadsheet,
  Library,
  ScrollText,
  Newspaper,
  ArrowRight,
} from "lucide-react";

type Publication = {
  id: string;

  title: string;

  type:
    | "Journal Article"
    | "Book"
    | "Book Chapter"
    | "Policy Brief"
    | "Technical Report"
    | "Conference Paper"
    | "Dataset"
    | "Working Paper"
    | "Toolkit"
    | "White Paper";

  year: string;

  citation: string;

  url?: string;
};

type ClusterPublicationsProps = {
  badge: string;

  title: string;

  description: string;

  publications: Publication[];
};

const publicationIcons = {
  "Journal Article": BookOpen,

  Book: Library,

  "Book Chapter": ScrollText,

  "Policy Brief": Newspaper,

  "Technical Report": FileText,

  "Conference Paper": FileText,

  Dataset: FileSpreadsheet,

  "Working Paper": FileText,

  Toolkit: FileText,

  "White Paper": ScrollText,
};

export default function ClusterPublications({
  badge,
  title,
  description,
  publications,
}: ClusterPublicationsProps) {
  return (
    <Section
      id="publications"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Knowledge generated within each Strategic
          Research Cluster is disseminated through
          peer-reviewed publications, policy documents,
          technical reports, books, datasets, and other
          scholarly outputs that support evidence-informed
          decision-making and sustainable development.
        </p>
      </div>

      <div className="mt-16 space-y-6">
        {publications.map((publication) => {
          const Icon =
            publicationIcons[publication.type];

          return (
            <Card
              key={publication.id}
              className="transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
            >
              <div className="grid gap-8 lg:grid-cols-[70px_1fr_auto]">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="primary">
                      {publication.type}
                    </Badge>

                    <Badge variant="secondary">
                      {publication.year}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {publication.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {publication.citation}
                  </p>
                </div>

                <div className="flex items-center">
                  {publication.url ? (
                    <a
                      href={publication.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
                    >
                      View

                      <ArrowRight className="h-5 w-5" />
                    </a>
                  ) : (
                    <Badge variant="secondary">
                      Coming Soon
                    </Badge>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {publications.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <BookOpen className="mx-auto h-16 w-16 text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              Publications Will Be Added Here
            </h3>

            <p className="mx-auto mt-6 max-w-4xl leading-9 text-slate-600">
              As research projects mature, this Strategic
              Research Cluster will publish journal
              articles, books, conference papers, policy
              briefs, technical reports, datasets,
              implementation frameworks, and other
              knowledge products that contribute to
              national development and global scholarship.
            </p>
          </Card>
        </div>
      )}

      <div className="mt-20 rounded-3xl bg-slate-50 p-10">
        <h3 className="text-center text-3xl font-bold text-slate-900">
          Commitment to Open Knowledge
        </h3>

        <p className="mx-auto mt-6 max-w-5xl text-center text-lg leading-9 text-slate-600">
          NICRG promotes responsible research dissemination
          by encouraging open science, interdisciplinary
          collaboration, ethical publishing, and the
          translation of research findings into accessible
          resources that support researchers, governments,
          industries, educators, practitioners, and local
          communities.
        </p>
      </div>
    </Section>
  );
}