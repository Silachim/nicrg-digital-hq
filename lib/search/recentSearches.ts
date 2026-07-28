const STORAGE_KEY = "NICRG_RECENT_SEARCHES";

export function getRecentSearches(): string[] {
  if (typeof window === "undefined") return [];

  return JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );
}

export function saveRecentSearch(query: string) {
  if (!query.trim()) return;

  const existing = getRecentSearches();

  const updated = [
    query,
    ...existing.filter((q) => q !== query),
  ].slice(0, 8);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}