import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";

import {
  Newspaper,
  Camera,
  Mic,
  LucideIcon,
} from "lucide-react";

type MediaItem = {
  title: string;
  icon: LucideIcon;
};

const media: MediaItem[] = [
  { title: "Press Releases", icon: Newspaper },
  { title: "Media Statements", icon: Newspaper },
  { title: "Photo Gallery", icon: Camera },
  { title: "Video Gallery", icon: Camera },
  { title: "Interviews", icon: Mic },
  { title: "Press Kits", icon: Newspaper },
];

export default function MediaCentrePage() {
  return (
    <>
      <Section background="emerald">
        <SectionHeader
          badge="News & Media"
          title="Media Centre"
          description="Official news releases, media resources, interviews, and institutional communications from NICRG."
        />
      </Section>

      <Section background="white">
        <SectionHeader
          badge="Media Resources"
          title="Communicating Research Impact"
          description="Supporting journalists, partners, and the public with credible information."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {media.map(({ title, icon: Icon }) => (
            <Card key={title}>
              <Icon className="h-10 w-10 text-emerald-700" />

              <h3 className="mt-6 text-xl font-bold">{title}</h3>

              <p className="mt-4 leading-8 text-slate-600">
                Official institutional media resources will be published here.
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}