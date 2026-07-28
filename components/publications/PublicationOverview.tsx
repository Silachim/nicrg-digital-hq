/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Publications Component
 * Component: PublicationsOverview
 * Version: 3.0.0
 *
 * Purpose:
 * Provides an overview of NICRG's publication ecosystem,
 * publication categories, and key institutional statistics.
 *
 * Used In:
 * • Publications Page
 * • Knowledge Repository
 * • Institutional Dashboard
 *
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StatisticStrip from "@/components/ui/StatisticStrip";
import Card from "@/components/ui/Card";

import {
  BookOpen,
  Microscope,
  Globe,
  Users,
  Landmark,
  GraduationCap,
} from "lucide-react";


type Statistic = {
  value: string;
  label: string;
};


type PublicationCategory = {
  title: string;
  description: string;
  icon:
    | "users"
    | "graduation"
    | "handshake"
    | "microscope"
    | "landmark"
    | "book"
    | "globe";
};


type PublicationsOverviewProps = {
  badge: string;

  title: string;

  description: string;

  categories?: PublicationCategory[];

  statistics?: Statistic[];

  className?: string;
};


const icons = {
  users: Users,
  graduation: GraduationCap,
  microscope: Microscope,
  landmark: Landmark,
  book: BookOpen,
  globe: Globe,
  handshake: Users,
};


export default function PublicationsOverview({
  badge,
  title,
  description,
  categories = [],
  statistics = [],
  className = "",
}: PublicationsOverviewProps) {
  return (
    <Section
      background="white"
      className={className}
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />


      {categories.length > 0 && (
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const Icon =
              icons[category.icon];

            return (
              <Card key={category.title}>
                <Icon className="h-10 w-10 text-emerald-700" />

                <h3 className="mt-6 text-xl font-bold">
                  {category.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {category.description}
                </p>
              </Card>
            );
          })}
        </div>
      )}


      {statistics.length > 0 && (
        <div className="mt-16">
          <StatisticStrip
            stats={statistics}
          />
        </div>
      )}
    </Section>
  );
}