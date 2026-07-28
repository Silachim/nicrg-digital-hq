"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type NavbarContextType = {
  searchOpen: boolean;
  setSearchOpen: (value: boolean) => void;

  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
};

const NavbarContext =
  createContext<NavbarContextType | null>(null);

export function NavbarProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [searchOpen, setSearchOpen] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <NavbarContext.Provider
      value={{
        searchOpen,
        setSearchOpen,
        mobileOpen,
        setMobileOpen,
      }}
    >
      {children}
    </NavbarContext.Provider>
  );
}

export function useNavbar() {
  const context = useContext(NavbarContext);

  if (!context) {
    throw new Error(
      "useNavbar must be used inside NavbarProvider."
    );
  }

  return context;
}