"use client";

import {
  BookOpen,
  Award,
  Medal,
  Users,
  Link2,
  FileText,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

export default function MembershipStep5() {
  const { data, updateData } = useMembershipForm();

  const outputs = data.researchOutputs;
  const profiles = outputs.academicProfiles;
  const publications = outputs.publications;

  return (
    <MultiStepFormLayout>
      <FormSectionCard
        title="Research Outputs & Professional Activities"
        description="Share your scholarly contributions, professional achievements and academic profiles."
      >
        <div className="space-y-10">

          {/* Academic Profiles */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Link2 className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Academic Profiles
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

           <input
  placeholder="ORCID iD"
  value={profiles.orcid}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          orcid: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="Google Scholar Profile"
  value={profiles.googleScholar}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          googleScholar: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="ResearchGate Profile"
  value={profiles.researchGate}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          researchGate: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="Scopus Author ID"
  value={profiles.scopus}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          scopus: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="Web of Science Researcher ID"
  value={profiles.webOfScience}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          webOfScience: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="Personal Website / Portfolio"
  value={profiles.website}
  onChange={(e) =>
    updateData({
      researchOutputs: {
        ...outputs,
        academicProfiles: {
          ...profiles,
          website: e.target.value,
        },
      },
    })
  }
  className="rounded-xl border border-slate-300 px-4 py-3"
/>

            </div>

          </div>

          {/* Publications */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Publications
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-3">

              <input
                type="number"
                placeholder="Journal Articles"
                value={publications.journalArticles}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      journalArticles:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Books"
                value={publications.books}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      books:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Book Chapters"
                value={publications.bookChapters ?? ""}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      bookChapters:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Conference Papers"
                value={publications.conferencePapers ?? ""}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      conferencePapers:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Policy Briefs"
                value={publications.policyBriefs ?? ""}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      policyBriefs:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Technical Reports"
                value={publications.technicalReports ?? ""}
                onChange={(e) =>
                  updateData({
  researchOutputs:{
    ...outputs,
    publications:{
      ...publications,
      technicalReports:Number(e.target.value),
    },
  },
})
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

          </div>

          {/* Grants */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Award className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Grants & Research Funding
              </h3>
            </div>

            <textarea
              rows={6}
              value={outputs.grants}
              onChange={(e) =>
                updateData({
                  researchOutputs:{
   ...outputs,
   grants:e.target.value,
}
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />

          </div>

          {/* Awards */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Medal className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Awards & Honours
              </h3>
            </div>

            <textarea
              rows={5}
              value={outputs.awards}
              onChange={(e) =>
                updateData({
                  researchOutputs: {
                    ...outputs,
                    awards: e.target.value,
                  }
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />

          </div>

         {/* Professional Activities */}

<div>

  <div className="mb-6 flex items-center gap-3">
    <Users className="text-emerald-700" />
    <h3 className="text-xl font-semibold">
      Professional Activities
    </h3>
  </div>

  <div className="space-y-6">

    <textarea
      rows={4}
      value={outputs.professionalMemberships}
      onChange={(e) =>
        updateData({
          researchOutputs: {
            ...outputs,
            professionalMemberships: e.target.value,
          },
        })
      }
      className="w-full rounded-xl border border-slate-300 px-4 py-3"
      placeholder="Professional memberships"
    />

    <textarea
      rows={4}
      value={outputs.editorialActivities}
      onChange={(e) =>
        updateData({
          researchOutputs: {
            ...outputs,
            editorialActivities: e.target.value,
          },
        })
      }
      className="w-full rounded-xl border border-slate-300 px-4 py-3"
      placeholder="Editorial appointments"
    />

    <textarea
      rows={4}
      value={outputs.professionalService}
      onChange={(e) =>
        updateData({
          researchOutputs: {
            ...outputs,
            professionalService: e.target.value,
          },
        })
      }
      className="w-full rounded-xl border border-slate-300 px-4 py-3"
      placeholder="Professional service"
    />

  </div>

</div>

{/* Additional Contributions */}

<div>

  <div className="mb-6 flex items-center gap-3">
    <FileText className="text-emerald-700" />
    <h3 className="text-xl font-semibold">
      Additional Scholarly Contributions
    </h3>
  </div>

  <textarea
    rows={6}
    value={outputs.additionalContributions}
    onChange={(e) =>
      updateData({
        researchOutputs: {
          ...outputs,
          additionalContributions: e.target.value,
        },
      })
    }
    className="w-full rounded-xl border border-slate-300 px-4 py-3"
  />

</div>

</div>

</FormSectionCard>

<StepNavigation />

</MultiStepFormLayout>
);
}