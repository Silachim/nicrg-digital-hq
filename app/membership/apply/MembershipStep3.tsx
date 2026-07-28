"use client";

import {
  GraduationCap,
  Building2,
  Briefcase,
  Award,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

export default function MembershipStep3() {
  const { data, updateData } = useMembershipForm();

  const profile = data.professionalProfile;

  return (
    <MultiStepFormLayout>

      <FormSectionCard
        title="Academic & Professional Profile"
        description="Help us understand your academic background and professional experience."
      >

        <div className="space-y-10">

          {/* Education */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Educational Background
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block font-medium">
                  Highest Qualification
                </label>

                <select
                  value={(profile.highestQualification as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        highestQualification: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                >
                 <option value="">
  Select qualification
</option>
<option>High School</option>
<option>Diploma</option>
<option>Bachelor&apos;s</option>
<option>Master&apos;s</option>
<option>Doctorate (PhD)</option>
<option>Postdoctoral</option>
<option>Professor</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Discipline
                </label>

                <input
                  value={(profile.discipline as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        discipline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                  placeholder="Education, Engineering, Medicine..."
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Field of Specialization
                </label>

                <input
                  value={(profile.specialization as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        specialization: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                  placeholder="Early Childhood Mathematics Education"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Graduation Year
                </label>

                <input
                  type="number"
                  value={(profile.graduationYear as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        graduationYear: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

            </div>

          </div>
                    {/* Institution */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Building2 className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Institution
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <input
                placeholder="Institution / Organisation"
                value={(profile.institution as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    professionalProfile: {
                      ...profile,
                      institution: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Faculty / College"
                value={(profile.faculty as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    professionalProfile: {
                      ...profile,
                      faculty: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Department"
                value={(profile.department as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    professionalProfile: {
                      ...profile,
                      department: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Research Centre"
                value={(profile.researchCentre as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    professionalProfile: {
                      ...profile,
                      researchCentre: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

          </div>
                    {/* Professional Information */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Briefcase className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Professional Information
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block font-medium">
                  Current Position
                </label>

                <input
                  value={(profile.currentPosition as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        currentPosition: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Employment Status
                </label>

                <select
                  value={(profile.employmentStatus as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        employmentStatus: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                >
                  <option value="">
                    Select status
                  </option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Self-employed</option>
                  <option>Consultant</option>
                  <option>Student</option>
                  <option>Retired</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Years of Professional Experience
                </label>

                <input
                  type="number"
                  value={(profile.yearsExperience as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        yearsExperience: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Professional Rank
                </label>

                <input
                  value={(profile.professionalRank as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      professionalProfile: {
                        ...profile,
                        professionalRank: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

            </div>

          </div>
                    {/* Professional Biography */}

          <div>

            <div className="mb-6 flex items-center gap-3">
              <Award className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Professional Biography
              </h3>
            </div>

            <textarea
              rows={8}
              value={(profile.biography as string) ?? ""}
              onChange={(e) =>
                updateData({
                  professionalProfile: {
                    ...profile,
                    biography: e.target.value,
                  },
                })
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
              placeholder="Provide a short professional biography describing your academic background, professional experience, research interests, achievements, and current responsibilities."
            />

          </div>

        </div>

      </FormSectionCard>

      <StepNavigation />

    </MultiStepFormLayout>
  );
}