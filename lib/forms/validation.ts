export function validateRequired<
  T extends Record<string, unknown>
>(
  values: T,
  required: (keyof T)[]
) {
  const errors: Partial<Record<keyof T, string>> = {};

  required.forEach((field) => {
    const value = values[field];

    if (
      value === undefined ||
      value === null ||
      value === ""
    ) {
      errors[field] = "Required";
    }
  });

  return errors;
}

export function validateEmail(
  email: string
) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(
  phone: string
) {
  return phone.replace(/\D/g, "").length >= 10;
}