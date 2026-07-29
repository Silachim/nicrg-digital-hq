/**
 * --------------------------------------------------------
 * NICRG Leadership Page
 * File: app/about/leadership/page.tsx
 * Version: 3.0.0
 *
 * Purpose:
 * Presents NICRG's leadership philosophy,
 * governance framework, institutional
 * structure, executive leadership,
 * research leadership, advisory bodies,
 * and opportunities for service.
 * --------------------------------------------------------
 */

import LeadershipHero from "@/components/leadership/LeadershipHero";
import LeadershipPhilosophy from "@/components/leadership/LeadershipPhilosophy";
import LeadershipStatistics from "@/components/leadership/LeadershipStatistics";
import LeadershipOrganogram from "@/components/leadership/LeadershipOrganogram";
import LeadershipStructure from "@/components/leadership/LeadershipStructure";
import LeadershipBoardOfTrustees from "@/components/leadership/LeadershipBoardOfTrustees";
import LeadershipExecutiveCommittee from "@/components/leadership/LeadershipExecutiveCommittee";
import LeadershipExecutiveTeam from "@/components/leadership/LeadershipExecutiveTeam";
import LeadershipClusterDirectors from "@/components/leadership/LeadershipClusterDirectors";
import LeadershipAdvisoryCouncil from "@/components/leadership/LeadershipAdvisoryCouncil";
import LeadershipTimeline from "@/components/leadership/LeadershipTimeline";
import LeadershipCallToServe from "@/components/leadership/LeadershipCallToServe";

import { leadershipHero } from "@/content/leadership/leadershipHero";
import { leadershipPhilosophy } from "@/content/leadership/leadershipPhilosophy";
import { leadershipStatistics } from "@/content/leadership/leadershipStatistics";
import { leadershipOrganogram } from "@/content/leadership/leadershipOrganogram";
import { leadershipStructure } from "@/content/leadership/leadershipStructure";
import { leadershipBoardOfTrustees } from "@/content/leadership/leadershipBoardOfTrustees";
import { leadershipExecutiveCommittee } from "@/content/leadership/leadershipExecutiveCommittee";
import { leadershipExecutiveTeam } from "@/content/leadership/leadershipExecutiveTeam";
import { leadershipResearchClusters } from "@/content/leadership/leadershipResearchClusters";
import { leadershipAdvisoryCouncil } from "@/content/leadership/leadershipAdvisoryCouncil";
import { leadershipTimeline } from "@/content/leadership/leadershipTimeline";
import { leadershipCallToServe } from "@/content/leadership/leadershipCallToServe";

export const metadata = {
  title:
    "Leadership | Nigerian Interdisciplinary Critical Research Group",

  description:
    "Meet the leadership of the Nigerian Interdisciplinary Critical Research Group (NICRG), including the Board of Trustees, Executive Committee, Research Directors, Advisory Council, and institutional leadership guiding interdisciplinary research and national development.",
};

export default function LeadershipPage() {
  return (
    <>
      <LeadershipHero
        {...leadershipHero}
      />

      <LeadershipPhilosophy
        {...leadershipPhilosophy}
      />

      <LeadershipStatistics
        {...leadershipStatistics}
      />

      <LeadershipOrganogram
        {...leadershipOrganogram}
      />

      <LeadershipStructure
        {...leadershipStructure}
      />

      <LeadershipBoardOfTrustees
        {...leadershipBoardOfTrustees}
      />

      <LeadershipExecutiveCommittee
        {...leadershipExecutiveCommittee}
      />

      <LeadershipExecutiveTeam
        {...leadershipExecutiveTeam}
      />

      <LeadershipClusterDirectors
        {...leadershipResearchClusters}
      />

      <LeadershipAdvisoryCouncil
        {...leadershipAdvisoryCouncil}
      />

      <LeadershipTimeline
        {...leadershipTimeline}
      />

      <LeadershipCallToServe
        {...leadershipCallToServe}
      />
    </>
  );
}