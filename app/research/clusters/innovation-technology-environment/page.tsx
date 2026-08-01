import * as data from "../data/innovationTechnologyEnvironment";

import {
  ClusterHero,
  ClusterNavigation,
  ClusterOverview,
} from "@/components/research-cluster";

import ClusterResearchAreas from "@/components/research-cluster/ClusterResearchAreas";
import ClusterThemes from "@/components/research-cluster/ClusterThemes";
import ClusterProjects from "@/components/research-cluster/ClusterProjects";
import ClusterPublications from "@/components/research-cluster/ClusterPublications";
import ClusterPartnerships from "@/components/research-cluster/ClusterPartnerships";
import ClusterImpact from "@/components/research-cluster/ClusterImpact";
import ClusterLeadership from "@/components/research-cluster/ClusterLeadership";
import ClusterResources from "@/components/research-cluster/ClusterResources";
import ClusterNews from "@/components/research-cluster/ClusterNews";
import ClusterOpportunities from "@/components/research-cluster/ClusterOpportunities";
import ClusterFAQ from "@/components/research-cluster/ClusterFAQ";
import ClusterContact from "@/components/research-cluster/ClusterContact";

export default function InnovationTechnologyEnvironmentPage() {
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