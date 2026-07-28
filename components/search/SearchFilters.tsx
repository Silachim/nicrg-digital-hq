"use client";

import type { SearchCategory } from "@/data/search/searchIndex";

const categories: ("All" | SearchCategory)[] = [
  "All",
  "Publication",
  "Research",
  "Project",
  "Programme",
  "Expert",
  "News",
  "Event",
  "Policy Brief",
  "Book",
  "Resource",
];

type SearchFiltersProps = {
  active: "All" | SearchCategory;
  onChange: (category: "All" | SearchCategory) => void;
};

export default function SearchFilters({
  active,
  onChange,
}: SearchFiltersProps) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`
            rounded-full
            px-4
            py-2
            text-sm
            font-medium
            transition

            ${
              active === category
                ? "bg-emerald-700 text-white"
                : "border border-slate-300 bg-white hover:border-emerald-600 hover:text-emerald-700"
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
}