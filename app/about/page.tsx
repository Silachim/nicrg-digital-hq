import PageTemplate from "@/components/common/PageTemplate";

import {
  AboutHero,
  Identity,
  OurStory,
  VisionMission,
  Leadership, 
  CoreValues,
  Roadmap,
  AboutCTA,
} from "@/components/about";

export default function AboutPage() {
  return (
    <PageTemplate
      breadcrumbs={[
        {
          label: "Home",
          href: "/",
        },
        {
          label: "About NICRG",
        },
      ]}
      next={{
        title: "Research",
        href: "/research",
      }}
      related={[
        {
          title: "Vision & Mission",
          href: "/about#vision",
        },
        {
          title: "Leadership",
          href: "/about#Leadership",
        },
        {
          title: "Governance",
          href: "/governance",
        },
        {
          title: "Partners",
          href: "/partners",
        },
      ]}
    >
      <main>
        <AboutHero />
        <Identity />
        <OurStory />
        <VisionMission />
        <CoreValues />
        <Leadership/>
        <Roadmap />
        <AboutCTA />
      </main>
    </PageTemplate>
  );
}