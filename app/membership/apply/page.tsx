import FormLayout from "@/components/forms/FormLayout";
import MembershipWizard from "./MembershipWizard";

export default function MembershipApplicationPage() {
  return (
    <FormLayout
      badge="Membership"
      title="Membership Application"
      description="Become part of Nigeria's premier interdisciplinary research network."
    >
      <MembershipWizard />
    </FormLayout>
  );
}