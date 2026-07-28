"use client";

import { Search } from "lucide-react";

type SearchTriggerProps = {
  onOpen: () => void;
};

export default function SearchTrigger({
  onOpen,
}: SearchTriggerProps) {
  return (
    <button
      type="button"
      aria-label="Open Executive Search"
      onClick={onOpen}
      className="
        hidden
        lg:flex
        h-11
        w-11
        items-center
        justify-center
        rounded-xl
        border
        border-slate-300
        transition-all
        duration-200
        hover:border-emerald-700
        hover:bg-emerald-50
        hover:text-emerald-700
      "
    >
      <Search size={20} />
    </button>
  );
}