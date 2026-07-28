export async function sendApplicantEmail(
  email: string,
  reference: string
) {
  console.log(
    "Applicant email:",
    email,
    reference
  );

  return true;
}

export async function sendAdminNotification(
  reference: string
) {
  console.log(
    "Admin notified:",
    reference
  );

  return true;
}