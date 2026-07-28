import {
  ResearchHero,
  ResearchPhilosophy,
  ResearchClusters,
  KnowledgePathway,
  ResearchDashboard,
} from "@/components/research";

export default function ResearchPage() {
  return (
    <main>
      <ResearchHero />
      <ResearchPhilosophy />
      <ResearchClusters />
      <KnowledgePathway />
      <ResearchDashboard />
    </main>
  );
}