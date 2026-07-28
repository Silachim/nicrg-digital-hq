"use client";

import { useMembershipForm } from "@/contexts/MembershipFormContext";

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
      </label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
      </label>

      <textarea
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3"
      />
    </div>
  );
}

export default function MembershipDynamicFields() {
  const { data, updateData } = useMembershipForm();

  const fields = data.dynamicFields;

  function updateField(
    key: keyof typeof fields,
    value: string
  ) {
    updateData({
      dynamicFields: {
        ...fields,
        [key]: value,
      },
    });
  }

  switch (data.membershipCategory) {

    case "Student":
      return (
        <>
          <Field
            label="University"
            value={fields.university}
            onChange={(v) =>
              updateField("university", v)
            }
          />

          <Field
            label="Programme"
            value={fields.programme}
            onChange={(v) =>
              updateField("programme", v)
            }
          />

          <Field
            label="Level of Study"
            value={fields.levelOfStudy}
            onChange={(v) =>
              updateField("levelOfStudy", v)
            }
          />

          <Field
            label="Expected Graduation Year"
            value={fields.expectedGraduationYear}
            onChange={(v) =>
              updateField(
                "expectedGraduationYear",
                v
              )
            }
          />

          <Field
            label="Academic Supervisor"
            value={fields.academicSupervisor}
            onChange={(v) =>
              updateField(
                "academicSupervisor",
                v
              )
            }
          />
        </>
      );
          case "Early Career Researcher":
      return (
        <>
          <Field
            label="Highest Qualification"
            value={fields.highestQualification}
            onChange={(v) =>
              updateField("highestQualification", v)
            }
          />

          <Field
            label="Current Position"
            value={fields.currentPosition}
            onChange={(v) =>
              updateField("currentPosition", v)
            }
          />

          <Field
            label="Institution"
            value={fields.institution}
            onChange={(v) =>
              updateField("institution", v)
            }
          />

          <Field
            label="Primary Research Area"
            value={fields.researchArea}
            onChange={(v) =>
              updateField("researchArea", v)
            }
          />

          <Field
            label="Years of Research Experience"
            value={fields.yearsOfResearchExperience}
            onChange={(v) =>
              updateField(
                "yearsOfResearchExperience",
                v
              )
            }
          />
        </>
      );

    case "Professional Member":
      return (
        <>
          <Field
            label="Current Employer"
            value={fields.currentEmployer}
            onChange={(v) =>
              updateField("currentEmployer", v)
            }
          />

          <Field
            label="Professional Position"
            value={fields.professionalPosition}
            onChange={(v) =>
              updateField(
                "professionalPosition",
                v
              )
            }
          />

          <Field
            label="Area of Practice"
            value={fields.areaOfPractice}
            onChange={(v) =>
              updateField("areaOfPractice", v)
            }
          />

          <Field
            label="Years of Professional Experience"
            value={
              fields.yearsOfProfessionalExperience
            }
            onChange={(v) =>
              updateField(
                "yearsOfProfessionalExperience",
                v
              )
            }
          />
        </>
      );

    case "Research Fellow":
      return (
        <>
          <Field
            label="Current Institution"
            value={fields.institution}
            onChange={(v) =>
              updateField("institution", v)
            }
          />

          <Field
            label="Current Position"
            value={fields.currentPosition}
            onChange={(v) =>
              updateField("currentPosition", v)
            }
          />

          <Field
            label="Research Area"
            value={fields.researchArea}
            onChange={(v) =>
              updateField("researchArea", v)
            }
          />

          <Field
            label="Years of Research Experience"
            value={fields.yearsOfResearchExperience}
            onChange={(v) =>
              updateField(
                "yearsOfResearchExperience",
                v
              )
            }
          />

          <TextAreaField
            label="Research Fellowship Summary"
            value={fields.professionalSummary}
            onChange={(v) =>
              updateField(
                "professionalSummary",
                v
              )
            }
          />
        </>
      );
      case "Institutional Member":
      return (
        <>
          <Field
            label="Organization Name"
            value={fields.organizationName}
            onChange={(v) =>
              updateField("organizationName", v)
            }
          />

          <Field
            label="Organization Type"
            value={fields.organizationType}
            onChange={(v) =>
              updateField("organizationType", v)
            }
          />

          <Field
            label="Institutional Representative"
            value={fields.representative}
            onChange={(v) =>
              updateField("representative", v)
            }
          />

          <Field
            label="Number of Staff"
            value={fields.staffSize}
            onChange={(v) =>
              updateField("staffSize", v)
            }
          />
        </>
      );

    case "Government Partner":
      return (
        <>
          <Field
            label="Ministry / Agency"
            value={fields.organizationName}
            onChange={(v) =>
              updateField("organizationName", v)
            }
          />

          <Field
            label="Department"
            value={fields.organizationType}
            onChange={(v) =>
              updateField("organizationType", v)
            }
          />

          <Field
            label="Contact Officer"
            value={fields.representative}
            onChange={(v) =>
              updateField("representative", v)
            }
          />

          <Field
            label="Position"
            value={fields.professionalPosition}
            onChange={(v) =>
              updateField("professionalPosition", v)
            }
          />

          <TextAreaField
            label="Area of Collaboration"
            value={fields.professionalSummary}
            onChange={(v) =>
              updateField("professionalSummary", v)
            }
          />
        </>
      );

    case "Corporate Partner":
      return (
        <>
          <Field
            label="Organization Name"
            value={fields.organizationName}
            onChange={(v) =>
              updateField("organizationName", v)
            }
          />

          <Field
            label="Industry"
            value={fields.areaOfPractice}
            onChange={(v) =>
              updateField("areaOfPractice", v)
            }
          />

          <Field
            label="Representative"
            value={fields.representative}
            onChange={(v) =>
              updateField("representative", v)
            }
          />

          <Field
            label="Position"
            value={fields.professionalPosition}
            onChange={(v) =>
              updateField("professionalPosition", v)
            }
          />

          <TextAreaField
            label="Collaboration Interests"
            value={fields.professionalSummary}
            onChange={(v) =>
              updateField("professionalSummary", v)
            }
          />
        </>
      );

    case "International Collaborator":
      return (
        <>
          <Field
            label="Country"
            value={fields.country}
            onChange={(v) =>
              updateField("country", v)
            }
          />

          <Field
            label="Institution"
            value={fields.institution}
            onChange={(v) =>
              updateField("institution", v)
            }
          />

          <Field
            label="Research Area"
            value={fields.researchArea}
            onChange={(v) =>
              updateField("researchArea", v)
            }
          />

          <Field
            label="Current Position"
            value={fields.currentPosition}
            onChange={(v) =>
              updateField("currentPosition", v)
            }
          />

          <TextAreaField
            label="Collaboration Interests"
            value={fields.professionalSummary}
            onChange={(v) =>
              updateField("professionalSummary", v)
            }
          />
        </>
      );
          default:
      return null;
  }
}