/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterNews
 * Version: 1.0.0
 *
 * Purpose:
 * Displays news, announcements, conferences,
 * workshops, funding calls, publications,
 * seminars, and other activities related to
 * a Strategic Research Cluster.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  CalendarDays,
  Newspaper,
  Megaphone,
  GraduationCap,
  HandCoins,
  BookOpen,
  ArrowRight,
} from "lucide-react";

type NewsCategory =
  | "Announcement"
  | "Conference"
  | "Workshop"
  | "Seminar"
  | "Funding Call"
  | "Publication"
  | "Event";

type ClusterNewsItem = {
  id: string;

  title: string;

  summary: string;

  category: NewsCategory;

  date: string;

  featured?: boolean;

  url?: string;
};

type ClusterNewsProps = {
  badge: string;

  title: string;

  description: string;

  news: ClusterNewsItem[];
};

const iconMap: Record<
  NewsCategory,
  typeof Newspaper
> = {
  Announcement: Megaphone,

  Conference: GraduationCap,

  Workshop: GraduationCap,

  Seminar: BookOpen,

  "Funding Call": HandCoins,

  Publication: Newspaper,

  Event: CalendarDays,
};

export default function ClusterNews({
  badge,
  title,
  description,
  news,
}: ClusterNewsProps) {
  return (
    <Section
      id="cluster-news"
      background="white"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Stay informed about the latest research
          activities, conferences, workshops,
          publications, funding opportunities,
          institutional announcements, and strategic
          initiatives within this Strategic Research
          Cluster.
        </p>
      </div>

      <div className="mt-16 space-y-8">
        {news.map((item) => {
          const Icon = iconMap[item.category];

          return (
            <Card
              key={item.id}
              className="transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="grid gap-8 lg:grid-cols-[80px_1fr_auto]">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
                  <Icon className="h-8 w-8 text-emerald-700" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="primary">
                      {item.category}
                    </Badge>

                    <Badge variant="secondary">
                      {item.date}
                    </Badge>

                    {item.featured && (
                      <Badge variant="success">
                        Featured
                      </Badge>
                    )}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
                    >
                      Read More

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

      {news.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <Newspaper className="mx-auto h-16 w-16 text-emerald-700" />

            <h3 className="mt-6 text-3xl font-bold text-slate-900">
              News Centre Coming Soon
            </h3>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-9 text-slate-600">
              This Strategic Research Cluster will
              regularly publish announcements,
              conferences, workshops, seminars,
              funding opportunities, research
              achievements, policy engagements, and
              institutional updates as programmes and
              partnerships continue to expand.
            </p>
          </Card>
        </div>
      )}

      <div className="mt-20 grid gap-8 md:grid-cols-3">
        <Card>
          <CalendarDays className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Events & Conferences
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Follow conferences, seminars,
            workshops, symposiums, webinars, and
            public lectures organized by the cluster.
          </p>
        </Card>

        <Card>
          <BookOpen className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Research Highlights
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Explore newly published research,
            policy briefs, technical reports,
            books, and significant research
            milestones.
          </p>
        </Card>

        <Card>
          <HandCoins className="h-10 w-10 text-emerald-700" />

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            Funding Opportunities
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Discover grants, fellowships,
            collaborative funding calls,
            scholarships, and research support
            opportunities.
          </p>
        </Card>
      </div>

      <div className="mt-20 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <h3 className="text-3xl font-bold">
          Stay Connected
        </h3>

        <p className="mx-auto mt-6 max-w-5xl text-lg leading-9 text-emerald-50">
          The Cluster News Centre serves as the
          primary communication platform for sharing
          research activities, strategic
          collaborations, funding announcements,
          capacity-building programmes, publications,
          and institutional developments across the
          NICRG research ecosystem.
        </p>
      </div>
    </Section>
  );
}