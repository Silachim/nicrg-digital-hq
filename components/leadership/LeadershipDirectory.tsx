/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipDirectory
 * Version: 1.0.0
 *
 * Purpose:
 * Displays the institutional leadership team
 * with expandable professional profile cards.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  UserRound,
  Mail,
  ExternalLink,
} from "lucide-react";

import type {
  LeadershipExecutiveTeamProps,
  LeadershipProfile,
} from "./types";

function LeadershipCard({
  name,
  position,
  office,
  credentials,
  biography,
  expertise,
  email,
  profileUrl,
}: LeadershipProfile) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <UserRound className="h-8 w-8 text-emerald-700" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            {name}
          </h3>

          <p className="font-medium text-emerald-700">
            {position}
          </p>
        </div>
      </div>

      <Badge
        variant="secondary"
        className="mt-6 w-fit"
      >
        {office}
      </Badge>

      {credentials && (
        <p className="mt-5 text-sm font-medium text-slate-700">
          {credentials}
        </p>
      )}

      <p className="mt-5 flex-1 leading-8 text-slate-600">
        {biography}
      </p>

      {expertise.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {expertise.map((item) => (
            <span
              key={item}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {(email || profileUrl) && (
        <div className="mt-8 flex gap-3">
          {email && (
            <Button
              href={`mailto:${email}`}
              variant="secondary"
            >
              <Mail className="h-4 w-4" />

              Contact
            </Button>
          )}

          {profileUrl && (
            <Button
              href={profileUrl}
              variant="primary"
            >
              View Profile

              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

export default function LeadershipDirectory({
  badge,
  title,
  description,
  members,
}: LeadershipExecutiveTeamProps) {
  return (
    <Section
      id="leadership-directory"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <LeadershipCard
            key={member.id}
            {...member}
          />
        ))}
      </div>
    </Section>
  );
}