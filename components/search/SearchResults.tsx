"use client";

import Link from "next/link";
import type { SearchDocument } from "@/data/search/searchIndex";

type SearchResultsProps = {
  results: SearchDocument[];
  query: string;
  onSelect?: () => void;
};

export default function SearchResults({
  results,
  query,
  onSelect,
}: SearchResultsProps) {
  if (!query.trim()) {
    return (
      <div className="py-10 text-center text-slate-500">
        Start typing to search across NICRG.
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="py-10 text-center text-slate-500">
        No results found for{" "}
        <span className="font-semibold">
          &ldquo;{query}&rdquo;
        </span>
        .
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {results.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          {...(onSelect
            ? {
                onClick: () => onSelect(),
              }
            : {})}
          className="
            block
            rounded-xl
            border
            border-slate-200
            p-4
            transition
            hover:border-emerald-600
            hover:bg-emerald-50
          "
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {item.description}
              </p>
            </div>

            <span
              className="
                rounded-full
                bg-slate-100
                px-3
                py-1
                text-xs
                font-medium
              "
            >
              {item.category}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}