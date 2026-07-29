/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterHero
 * Version: 1.0.0
 *
 * Purpose:
 * Hero section for every Strategic Research
 * Cluster page.
 *
 * Used by:
 * • Cluster A
 * • Cluster B
 * • Cluster C
 * • Cluster D
 * • Cluster E
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  ArrowRight,
  BookOpen,
  FolderOpen,
  Users,
} from "lucide-react";

type ClusterHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
  description: string;

  statistics: {
    researchAreas: number;
    researchThemes: number;
    projects: number;
    researchers: number;
  };

  primaryButton: {
    label: string;
    href: string;
  };

  secondaryButton: {
    label: string;
    href: string;
  };
};

export default function ClusterHero({
  badge,
  title,
  subtitle,
  description,
  statistics,
  primaryButton,
  secondaryButton,
}: ClusterHeroProps) {
  return (
    <Section
      background="gradient"
      className="relative overflow-hidden"
    >
      {/* Background Decoration */}

      <div className="absolute inset-0 opacity-5">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-emerald-600 blur-3xl" />

        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-teal-600 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <div>
            <Badge variant="primary">
              {badge}
            </Badge>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              {title}
            </h1>

            <p className="mt-5 text-xl font-semibold text-emerald-700">
              {subtitle}
            </p>

            <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-600">
              {description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                href={primaryButton.href}
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                {primaryButton.label}
              </Button>

              <Button
                href={secondaryButton.href}
                variant="secondary"
              >
                {secondaryButton.label}
              </Button>
            </div>
          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <BookOpen className="h-10 w-10 text-emerald-600" />

              <h3 className="mt-5 text-4xl font-bold text-slate-900">
                {statistics.researchAreas}
              </h3>

              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                Research Areas
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <FolderOpen className="h-10 w-10 text-blue-600" />

              <h3 className="mt-5 text-4xl font-bold text-slate-900">
                {statistics.researchThemes}
              </h3>

              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                Strategic Themes
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <FolderOpen className="h-10 w-10 text-amber-600" />

              <h3 className="mt-5 text-4xl font-bold text-slate-900">
                {statistics.projects}
              </h3>

              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                Research Projects
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <Users className="h-10 w-10 text-purple-600" />

              <h3 className="mt-5 text-4xl font-bold text-slate-900">
                {statistics.researchers}
              </h3>

              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
                Researchers
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}