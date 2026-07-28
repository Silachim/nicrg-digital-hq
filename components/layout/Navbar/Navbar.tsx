"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import UtilityBar from "./UtilityBar";
import Logo from "./Logo";
import DesktopNavigation from "./DesktopNavigation";
import DesktopActions from "./DesktopActions";
import MobileNavigation from "./MobileNavigation";

import { SearchProvider } from "./SearchProvider";

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setScrolled(window.scrollY > 30);

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <SearchProvider>

      <UtilityBar />

      <header
        className={`
          sticky
          top-0
          z-50
          border-b
          border-slate-200
          bg-white/95
          backdrop-blur-md
          transition-all
          duration-300
          ${
            scrolled
              ? "shadow-lg"
              : "shadow-sm"
          }
        `}
      >
        <div
          className={`
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
            px-6
            lg:px-8
            ${
              scrolled
                ? "h-16"
                : "h-20"
            }
          `}
        >
          <Logo />

          <DesktopNavigation
            currentPath={pathname}
          />

          <DesktopActions
            mobileOpen={mobileOpen}
            onMobile={() =>
              setMobileOpen(!mobileOpen)
            }
          />

        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() =>
          setMobileOpen(false)
        }
      />

    </SearchProvider>
  );
}