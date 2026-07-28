"use client";

import {
  Microscope,
  Search,
  Globe2,
  Database,
  Languages,
  MapPinned,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

export default function MembershipStep4() {
  const { data, updateData } = useMembershipForm();

  const profile = data.researchProfile;

  const handleMultiSelect = (
    e: React.ChangeEvent<HTMLSelectElement>,
    field: "researchAreas" | "sdgs"
  ) => {
    const values = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    updateData({
      researchProfile: {
        ...profile,
        [field]: values,
      },
    });
  };

  return (
    <MultiStepFormLayout>

      <FormSectionCard
        title="Research Expertise"
        description="Tell us about your research interests, expertise, methodologies and technical skills."
      >

        <div className="space-y-10">

          {/* Research Areas */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Microscope className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Research Areas
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <select
                multiple
                value={(profile.researchAreas as string[]) ?? []}
                onChange={(e) =>
                  handleMultiSelect(
                    e,
                    "researchAreas"
                  )
                }
                className="h-56 rounded-xl border border-slate-300 p-4"
              >
                <option>Artificial Intelligence</option>
                <option>Education</option>
                <option>Health</option>
                <option>Agriculture</option>
                <option>Climate Change</option>
                <option>Engineering</option>
                <option>Economics</option>
                <option>Governance</option>
                <option>Security</option>
                <option>Social Sciences</option>
                <option>Humanities</option>
                <option>Public Policy</option>
              </select>

              <div className="space-y-6">
<input
  placeholder="Primary Research Area"
  value={profile.primaryResearchArea ?? ""}
  onChange={(e) =>
    updateData({
      researchProfile: {
        ...profile,
        primaryResearchArea: e.target.value,
      },
    })
  }
  className="w-full rounded-xl border border-slate-300 px-4 py-3"
/>

<input
  placeholder="Secondary Research Area"
  value={profile.secondaryResearchArea ?? ""}
  onChange={(e) =>
    updateData({
      researchProfile: {
        ...profile,
        secondaryResearchArea: e.target.value,
      },
    })
  }
  className="w-full rounded-xl border border-slate-300 px-4 py-3"
/>

              </div>

            </div>

          </div>
                   {/* Research Keywords */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Search className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Research Keywords
              </h3>
            </div>

            <textarea
              rows={5}
              value={profile.keywords.join(", ")}
              onChange={(e) =>
                updateData({
                  researchProfile: {
                    ...profile,
                    keywords: e.target.value
  .split(",")
  .map((k) => k.trim())
  .filter(Boolean),
                  },
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Separate keywords with commas.
Example:
Artificial Intelligence, STEM Education, Climate Policy, Machine Learning, Curriculum Studies..."
            />

          </div>

          {/* Sustainable Development Goals */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Globe2 className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Sustainable Development Goals (SDGs)
              </h3>
            </div>

            <select
              multiple
              value={(profile.sdgs as string[]) ?? []}
              onChange={(e) =>
                handleMultiSelect(e, "sdgs")
              }
              className="h-56 w-full rounded-xl border border-slate-300 p-4"
            >
              <option>SDG 1 - No Poverty</option>
              <option>SDG 2 - Zero Hunger</option>
              <option>SDG 3 - Good Health</option>
              <option>SDG 4 - Quality Education</option>
              <option>SDG 5 - Gender Equality</option>
              <option>SDG 6 - Clean Water</option>
              <option>SDG 7 - Affordable Energy</option>
              <option>SDG 8 - Decent Work</option>
              <option>SDG 9 - Industry & Innovation</option>
              <option>SDG 10 - Reduced Inequalities</option>
              <option>SDG 11 - Sustainable Cities</option>
              <option>SDG 12 - Responsible Consumption</option>
              <option>SDG 13 - Climate Action</option>
              <option>SDG 14 - Life Below Water</option>
              <option>SDG 15 - Life on Land</option>
              <option>SDG 16 - Peace & Justice</option>
              <option>SDG 17 - Partnerships</option>
            </select>

          </div> 
                    {/* Research Methods & Software */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Database className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Research Methods & Software
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <textarea
                rows={6}
                value={profile.methodologies}
                onChange={(e) =>
                  updateData({
                    researchProfile: {
                      ...profile,
                      methodologies: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
                placeholder={`Research Methodologies

Examples:

Quantitative

Qualitative

Mixed Methods

Experimental

Case Study

Survey

Action Research`}
              />

              <textarea
                rows={6}
                value={profile.software}
                onChange={(e) =>
                  updateData({
                    researchProfile: {
                      ...profile,
                      software: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
                placeholder={`Software Expertise

Examples:

SPSS

R

Python

NVivo

ATLAS.ti

MATLAB

ArcGIS

STATA

Excel`}
              />

            </div>

          </div>
                    {/* Languages */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Languages className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Languages
              </h3>
            </div>

            <textarea
              rows={4}
              value={profile.languages.join(", ")}
              onChange={(e) =>
                updateData({
                  researchProfile: {
                    ...profile,
                   languages: e.target.value
  .split(",")
  .map((l) => l.trim())
  .filter(Boolean),
                  },
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="English, French, Yoruba, Hausa, Arabic..."
            />

          </div>

          {/* Countries of Research Experience */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <MapPinned className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Countries of Research Experience
              </h3>
            </div>

            <textarea
              rows={4}
              value={profile.countriesOfResearchExperience.join(", ")}
              onChange={(e) =>
                updateData({
                  researchProfile: {
                    ...profile,
                   countriesOfResearchExperience: e.target.value
  .split(",")
  .map((c) => c.trim())
  .filter(Boolean),
                  },
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Nigeria, Ghana, Kenya, United States, Canada..."
            />

          </div>

        </div>

      </FormSectionCard>

      <StepNavigation />

    </MultiStepFormLayout>
  );
}