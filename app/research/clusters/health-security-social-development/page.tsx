import * as data from "../data/healthSecuritySocialDevelopment";

import {
  ClusterHero,
  ClusterNavigation,
  ClusterOverview,
  ClusterResearchAreas,
  ClusterThemes,
  ClusterProjects,
  ClusterPublications,
  ClusterPartnerships,
  ClusterImpact,
  ClusterLeadership,
  ClusterResources,
  ClusterNews,
  ClusterOpportunities,
  ClusterFAQ,
  ClusterContact,
} from "@/components/research-cluster";

export default function HealthSecuritySocialDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background">
      <ClusterHero {...data.hero} />

      <ClusterNavigation {...data.navigation} />

      <ClusterOverview {...data.overview} />

      <ClusterResearchAreas {...data.researchAreas} />

      <ClusterThemes {...data.themes} />

      <ClusterProjects {...data.projects} />

      <ClusterPublications {...data.publications} />

      <ClusterPartnerships {...data.partnerships} />

      <ClusterImpact {...data.impact} />

      <ClusterLeadership {...data.leadership} />

      <ClusterResources {...data.resources} />

      <ClusterNews {...data.news} />

      <ClusterOpportunities {...data.opportunities} />

      <ClusterFAQ {...data.faq} />

      <ClusterContact {...data.contact} />
    </main>
  );
}