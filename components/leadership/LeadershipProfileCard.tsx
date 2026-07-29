/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Leadership Module
 * Component: LeadershipProfileCard
 * Version: 2.0.0
 *
 * Purpose:
 * Reusable profile card for members of the
 * Executive Team, Board of Trustees, Advisory
 * Council, and other institutional leadership.
 * --------------------------------------------------------
 */

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  Mail,
  Link,
  Globe,
  BookOpen,
  Library,
} from "lucide-react";

import type { LeadershipProfile } from "./types";

type LeadershipProfileCardProps = {
  member: LeadershipProfile;
};

export default function LeadershipProfileCard({
  member,
}: LeadershipProfileCardProps) {
  return (
    <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-full flex-col">
        {/* Profile Image */}

        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-3xl font-bold text-slate-500">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>
              {member.name === "Vacant"
                ? "?"
                : member.name.charAt(0)}
            </span>
          )}
        </div>

        {/* Basic Information */}

        <div className="mt-8 text-center">
          <Badge variant="primary">
            {member.position}
          </Badge>

          <h3 className="mt-5 text-2xl font-bold text-slate-900">
            {member.name}
          </h3>

          {member.credentials && (
            <p className="mt-2 font-medium text-emerald-700">
              {member.credentials}
            </p>
          )}

          <p className="mt-2 text-sm uppercase tracking-wide text-slate-500">
            {member.office}
          </p>
        </div>

        {/* Biography */}

        <p className="mt-8 flex-grow leading-8 text-slate-600">
          {member.biography}
        </p>

        {/* Expertise */}

        {member.expertise.length > 0 && (
          <div className="mt-8">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Expertise
            </h4>

            <div className="flex flex-wrap gap-2">
              {member.expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact Links */}

        {(member.email ||
          member.linkedin ||
          member.orcid ||
          member.researchGate ||
          member.profileUrl) && (
          <div className="mt-8 flex flex-wrap justify-center gap-4 border-t border-slate-200 pt-6">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                aria-label="Email"
                className="text-slate-500 transition hover:text-emerald-700"
              >
                <Mail className="h-5 w-5" />
              </a>
            )}

            {member.linkedin && (
  <a
    href={member.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="text-slate-500 transition hover:text-emerald-700"
  >
    <Link className="h-5 w-5" />
  </a>
)}
            {member.orcid && (
              <a
                href={member.orcid}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ORCID"
                className="text-slate-500 transition hover:text-emerald-700"
              >
                <BookOpen className="h-5 w-5" />
              </a>
            )}

            {member.researchGate && (
              <a
                href={member.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ResearchGate"
                className="text-slate-500 transition hover:text-emerald-700"
              >
                <Library className="h-5 w-5" />
              </a>
            )}

            {member.profileUrl && (
              <a
                href={member.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profile"
                className="text-slate-500 transition hover:text-emerald-700"
              >
                <Globe className="h-5 w-5" />
              </a>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}