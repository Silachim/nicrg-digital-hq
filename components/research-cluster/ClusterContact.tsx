/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterContact
 * Version: 1.0.0
 *
 * Purpose:
 * Provides official contact information for a
 * Strategic Research Cluster, including the
 * Research Director, Secretariat, collaboration
 * enquiries, and general communication channels.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  Building2,
  BriefcaseBusiness,
  ArrowRight,
  Clock3,
} from "lucide-react";

type ClusterContactPerson = {
  name: string;
  position: string;
  email: string;
  phone?: string;
};

type ClusterContactProps = {
  badge: string;

  title: string;

  description: string;

  director: ClusterContactPerson;

  secretariat: ClusterContactPerson;

  officeAddress: string;

  website?: string;

  collaborationEmail: string;

  officeHours: string;
};

export default function ClusterContact({
  badge,
  title,
  description,
  director,
  secretariat,
  officeAddress,
  website,
  collaborationEmail,
  officeHours,
}: ClusterContactProps) {
  return (
    <Section
      id="cluster-contact"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          We welcome enquiries from researchers,
          universities, government agencies,
          development organizations, industry,
          students, media organizations, and
          community partners interested in
          collaborating with this Strategic
          Research Cluster.
        </p>
      </div>

      <div className="mt-16 grid gap-8 xl:grid-cols-2">
        <Card className="h-full">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-emerald-700" />

            <h3 className="text-2xl font-bold text-slate-900">
              Cluster Leadership
            </h3>
          </div>

          <div className="mt-8 space-y-8">
            <div className="rounded-2xl bg-slate-50 p-6">
              <Badge variant="primary">
                Research Director
              </Badge>

              <h4 className="mt-4 text-xl font-bold text-slate-900">
                {director.name}
              </h4>

              <p className="mt-2 font-medium text-emerald-700">
                {director.position}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-emerald-700" />

                  <span>{director.email}</span>
                </div>

                {director.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-emerald-700" />

                    <span>{director.phone}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6">
              <Badge variant="secondary">
                Cluster Secretariat
              </Badge>

              <h4 className="mt-4 text-xl font-bold text-slate-900">
                {secretariat.name}
              </h4>

              <p className="mt-2 font-medium text-emerald-700">
                {secretariat.position}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-emerald-700" />

                  <span>{secretariat.email}</span>
                </div>

                {secretariat.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-emerald-700" />

                    <span>{secretariat.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card className="h-full">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-emerald-700" />

            <h3 className="text-2xl font-bold text-slate-900">
              Contact Information
            </h3>
          </div>

          <div className="mt-8 space-y-6">

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-6 w-6 text-emerald-700" />

              <div>
                <h4 className="font-semibold text-slate-900">
                  Office Address
                </h4>

                <p className="mt-2 leading-8 text-slate-600">
                  {officeAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-6 w-6 text-emerald-700" />

              <div>
                <h4 className="font-semibold text-slate-900">
                  Collaboration Enquiries
                </h4>

                <p className="mt-2 text-slate-600">
                  {collaborationEmail}
                </p>
              </div>
            </div>

            {website && (
              <div className="flex items-start gap-4">
                <Globe className="mt-1 h-6 w-6 text-emerald-700" />

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Website
                  </h4>

                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-emerald-700 hover:underline"
                  >
                    {website}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4">
              <Clock3 className="mt-1 h-6 w-6 text-emerald-700" />

              <div>
                <h4 className="font-semibold text-slate-900">
                  Office Hours
                </h4>

                <p className="mt-2 text-slate-600">
                  {officeHours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Button
              href={`mailto:${collaborationEmail}`}
              variant="primary"
            >
              Contact This Cluster
            </Button>
          </div>
        </Card>
      </div>

      <div className="mt-20 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <BriefcaseBusiness className="mx-auto h-14 w-14" />

        <h3 className="mt-6 text-3xl font-bold">
          Let's Build Research Together
        </h3>

        <p className="mx-auto mt-6 max-w-5xl text-lg leading-9 text-emerald-50">
          NICRG's Strategic Research Clusters thrive on
          interdisciplinary collaboration. Whether you
          represent a university, research institute,
          government agency, development organization,
          industry, civil society organization, or local
          community, we welcome opportunities to
          collaborate in generating evidence that informs
          policy, drives innovation, and contributes to
          sustainable national development.
        </p>

        <div className="mt-10 flex justify-center">
          <Button
            href={`mailto:${collaborationEmail}`}
            variant="secondary"
          >
            Start a Collaboration

            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </Section>
  );
}