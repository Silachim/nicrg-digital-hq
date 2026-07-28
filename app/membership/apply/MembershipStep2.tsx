"use client";

import {
  User,
  Mail,
  MapPin,
  Camera,
} from "lucide-react";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

import MultiStepFormLayout from "@/components/forms/MultiStepFormLayout";
import FormSectionCard from "@/components/forms/FormSectionCard";
import StepNavigation from "@/components/forms/StepNavigation";

export default function MembershipStep2() {
  const { data, updateData } = useMembershipForm();

  const personal = data.personalInformation;

  return (
    <MultiStepFormLayout>
      <FormSectionCard
        title="Personal Information"
        description="Tell us about yourself. This information will be used to create your NICRG member profile."
      >
        <div className="space-y-10">

          {/* Identity */}

          <section>

            <div className="mb-6 flex items-center gap-3">
              <User className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Identity
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block font-medium">
                  Title
                </label>

                <select
                  value={(personal.title as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        title: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                >
                  <option value="">
                    Select Title
                  </option>

                  <option>Mr.</option>
                  <option>Mrs.</option>
                  <option>Miss</option>
                  <option>Dr.</option>
                  <option>Prof.</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Gender
                </label>

                <select
                  value={(personal.gender as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        gender: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option>Male</option>
                  <option>Female</option>
                  <option>Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  First Name
                </label>

                <input
                  value={(personal.firstName as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        firstName: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Middle Name
                </label>

                <input
                  value={(personal.middleName as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        middleName: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Last Name
                </label>

                <input
                  value={(personal.lastName as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        lastName: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Date of Birth
                </label>

                <input
                  type="date"
                  value={(personal.dateOfBirth as string) ?? ""}
                  onChange={(e) =>
                    updateData({
                      personalInformation: {
                        ...personal,
                        dateOfBirth: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </div>

            </div>

          </section>

          {/* Contact Information */}

          <section>

            <div className="mb-6 flex items-center gap-3">
              <Mail className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Contact Information
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <input
                type="email"
                placeholder="Primary Email"
                value={(personal.email as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      email: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                type="email"
                placeholder="Secondary Email"
                value={(personal.secondaryEmail as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      secondaryEmail: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Mobile Number"
                value={(personal.phone as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      phone: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Alternative Phone Number"
                value={(personal.alternativePhone as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      alternativePhone: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

          </section>
                    {/* Location */}

          <section>

            <div className="mb-6 flex items-center gap-3">
              <MapPin className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Residential Address
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <input
                placeholder="Country"
                value={(personal.country as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      country: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="State / Province"
                value={(personal.state as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      state: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="City"
                value={(personal.city as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      city: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

              <input
                placeholder="Postal Code"
                value={(personal.postalCode as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      postalCode: e.target.value,
                    },
                  })
                }
                className="rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

            <div className="mt-6">

              <textarea
                rows={4}
                placeholder="Residential Address"
                value={(personal.address as string) ?? ""}
                onChange={(e) =>
                  updateData({
                    personalInformation: {
                      ...personal,
                      address: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-3"
              />

            </div>

          </section>

          {/* Profile Photograph */}

          <section>

            <div className="mb-6 flex items-center gap-3">
              <Camera className="text-emerald-700" />
              <h3 className="text-xl font-semibold">
                Profile Photograph
              </h3>
            </div>

            <label
              className="
                flex
                cursor-pointer
                flex-col
                items-center
                justify-center
                rounded-2xl
                border-2
                border-dashed
                border-slate-300
                px-8
                py-12
                transition
                hover:border-emerald-600
                hover:bg-emerald-50
              "
            >

              <Camera
                size={42}
                className="text-slate-400"
              />

              <p className="mt-4 text-lg font-semibold">
                Upload Passport Photograph
              </p>

              <p className="mt-2 text-sm text-slate-500">
                JPG or PNG • Maximum 5 MB
              </p>

              <input
                type="file"
                accept=".jpg,.jpeg,.png"
                className="hidden"
              />

            </label>

          </section>

        </div>

      </FormSectionCard>

      <StepNavigation />

    </MultiStepFormLayout>
  );
}