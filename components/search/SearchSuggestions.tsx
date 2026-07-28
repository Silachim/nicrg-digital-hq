"use client";

type SearchSuggestionsProps = {
  suggestions: string[];
  onSelect: (value: string) => void;
};

export default function SearchSuggestions({
  suggestions,
  onSelect,
}: SearchSuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {suggestions.map((item) => (
        <button
          key={item}
          onClick={() => onSelect(item)}
          className="
            rounded-full
            border
            border-slate-300
            px-3
            py-1
            text-sm
            transition
            hover:border-emerald-700
            hover:bg-emerald-50
          "
        >
          {item}
        </button>
      ))}
    </div>
  );
}