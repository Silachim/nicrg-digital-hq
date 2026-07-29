/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Module
 * Component: ResearchThemes
 * Version: 1.0.0
 *
 * Purpose:
 * Displays NICRG's cross-cutting research themes.
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

type Theme = {
  title: string;

  description: string;
};

type ResearchThemesProps = {
  badge: string;

  title: string;

  description: string;

  themes: Theme[];
};

export default function ResearchThemes({
  badge,
  title,
  description,
  themes,
}: ResearchThemesProps) {
  return (
    <Section background="slate">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {themes.map((theme) => (
          <Card
            key={theme.title}
            className="h-full"
          >
            <h3 className="text-2xl font-bold text-slate-900">
              {theme.title}
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              {theme.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}