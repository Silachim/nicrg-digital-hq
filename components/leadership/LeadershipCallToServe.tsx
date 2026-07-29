/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipCallToServe
 * Version: 1.0.0
 *
 * Purpose:
 * Concluding call-to-action inviting scholars,
 * professionals, institutions, and development
 * partners to contribute to NICRG leadership
 * and institutional growth.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

import {
  Users,
  ArrowRight,
  Handshake,
} from "lucide-react";

type LeadershipCallToServeProps = {
  badge: string;

  title: string;

  description: string;

  primaryButton: {
    label: string;
    href: string;
  };

  secondaryButton: {
    label: string;
    href: string;
  };
};

export default function LeadershipCallToServe({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: LeadershipCallToServeProps) {
  return (
    <Section
      id="leadership-call-to-serve"
      background="white"
    >
      <Card className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-slate-900 p-12 text-white">
        <Badge
          variant="secondary"
          className="bg-white/15 text-white"
        >
          {badge}
        </Badge>

        <div className="mt-8 flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                <Users className="h-8 w-8" />
              </div>

              <Handshake className="h-8 w-8 opacity-80" />
            </div>

            <h2 className="text-4xl font-bold leading-tight">
              {title}
            </h2>

            <p className="mt-6 text-lg leading-9 text-emerald-50">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:min-w-[260px]">
            <Button
              href={primaryButton.href}
              className="justify-center"
            >
              {primaryButton.label}

              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button
              href={secondaryButton.href}
              variant="secondary"
              className="justify-center"
            >
              {secondaryButton.label}
            </Button>
          </div>
        </div>
      </Card>
    </Section>
  );
}