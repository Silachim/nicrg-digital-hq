import {
  searchIndex,
  SearchDocument,
} from "@/data/search/searchIndex";

export function searchNICRG(
  query: string
): SearchDocument[] {

  if (!query.trim()) return [];

  const q = query.toLowerCase();

  return searchIndex.filter((item) =>

    item.title.toLowerCase().includes(q)

    ||

    item.description
      .toLowerCase()
      .includes(q)

    ||

    item.keywords.some((keyword) =>
      keyword
        .toLowerCase()
        .includes(q)
    )

  );

}