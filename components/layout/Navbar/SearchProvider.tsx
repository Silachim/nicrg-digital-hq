"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { ExecutiveSearch } from "@/components/search";

type SearchContextType = {
  openSearch: () => void;
  closeSearch: () => void;
};

const SearchContext =
  createContext<SearchContextType | null>(null);

export function SearchProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <SearchContext.Provider
      value={{
        openSearch: () => setOpen(true),
        closeSearch: () => setOpen(false),
      }}
    >
      {children}

      {open && (
        <ExecutiveSearch
          onClose={() => setOpen(false)}
        />
      )}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error(
      "useSearch must be used inside SearchProvider."
    );
  }

  return context;
}