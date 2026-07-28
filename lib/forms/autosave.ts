const PREFIX = "nicrg-form";

export function saveDraft(
  formName: string,
  values: Record<string, unknown>
) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    `${PREFIX}-${formName}`,
    JSON.stringify(values)
  );
}

export function loadDraft<T = Record<string, unknown>>(
  formName: string
): T | null {
  if (typeof window === "undefined") return null;

  const data = localStorage.getItem(
    `${PREFIX}-${formName}`
  );

  if (!data) return null;

  return JSON.parse(data) as T;
}

export function clearDraft(
  formName: string
) {
  if (typeof window === "undefined") return;

  localStorage.removeItem(
    `${PREFIX}-${formName}`
  );
}