import { generateReference } from "./generateReference";
import {
  sendAdminNotification,
  sendApplicantEmail,
} from "./email";

type ApplicationSubmission = {
  email: string;
} & Record<string, unknown>;

export async function submitApplication<
  T extends ApplicationSubmission
>(
  values: T
) {
  const reference = generateReference();

  await sendApplicantEmail(
    values.email,
    reference
  );

  await sendAdminNotification(
    reference
  );

  return {
    success: true,
    reference,
  };
}