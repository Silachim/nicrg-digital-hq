/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterCTA
 * Version: 1.0.0
 *
 * Purpose:
 * Final call-to-action section encouraging
 * visitors to collaborate, conduct research,
 * support the cluster, explore other clusters,
 * or contact NICRG.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  ArrowRight,
  Handshake,
  Users,
  GraduationCap,
  Lightbulb,
  Globe2,
} from "lucide-react";

type ClusterCTAProps = {
  badge: string;

  title: string;

  description: string;

  primaryAction: {
    label: string;
    href: string;
  };

  secondaryAction?: {
    label: string;
    href: string;
  };
};

export default function ClusterCTA({
  badge,
  title,
  description,
  primaryAction,
  secondaryAction,
}: ClusterCTAProps) {
  return (
    <Section
      id="cluster-cta"
      background="gradient"
      className="overflow-hidden"
    >
      <div className="relative rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 px-8 py-20 text-white lg:px-20">

        <div className="absolute right-0 top-0 hidden h-64 w-64 rounded-full bg-white/5 blur-3xl lg:block" />

        <div className="absolute bottom-0 left-0 hidden h-72 w-72 rounded-full bg-white/5 blur-3xl lg:block" />

        <div className="relative mx-auto max-w-5xl text-center">

          <Badge variant="secondary">
            {badge}
          </Badge>

          <h2 className="mt-8 text-4xl font-bold leading-tight lg:text-5xl">
            {title}
          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-emerald-50">
            {description}
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <Handshake className="mx-auto h-10 w-10" />

              <h3 className="mt-5 text-xl font-semibold">
                Collaborate
              </h3>

              <p className="mt-3 text-sm leading-7 text-emerald-100">
                Build interdisciplinary partnerships
                that address complex societal
                challenges through rigorous research.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <GraduationCap className="mx-auto h-10 w-10" />

              <h3 className="mt-5 text-xl font-semibold">
                Learn
              </h3>

              <p className="mt-3 text-sm leading-7 text-emerald-100">
                Engage in fellowships, internships,
                graduate research, seminars, and
                professional development programmes.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <Lightbulb className="mx-auto h-10 w-10" />

              <h3 className="mt-5 text-xl font-semibold">
                Innovate
              </h3>

              <p className="mt-3 text-sm leading-7 text-emerald-100">
                Transform research evidence into
                practical innovations, policies,
                technologies, and sustainable
                solutions.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <Globe2 className="mx-auto h-10 w-10" />

              <h3 className="mt-5 text-xl font-semibold">
                Create Impact
              </h3>

              <p className="mt-3 text-sm leading-7 text-emerald-100">
                Contribute to evidence-informed
                policies that strengthen institutions,
                communities, and national
                development.
              </p>
            </div>

          </div>

          <div className="mt-20 flex flex-col justify-center gap-5 sm:flex-row">

            <Button
              href={primaryAction.href}
              variant="secondary"
            >
              {primaryAction.label}

              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            {secondaryAction && (
              <Button
                href={secondaryAction.href}
                variant="ghost"
                className="border border-white text-white hover:bg-white hover:text-emerald-700"
              >
                {secondaryAction.label}
              </Button>
            )}

          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-emerald-100">

            <span className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Researchers
            </span>

            <span>•</span>

            <span>Universities</span>

            <span>•</span>

            <span>Government</span>

            <span>•</span>

            <span>Industry</span>

            <span>•</span>

            <span>Development Partners</span>

            <span>•</span>

            <span>Communities</span>

          </div>

        </div>
      </div>
    </Section>
  );
}