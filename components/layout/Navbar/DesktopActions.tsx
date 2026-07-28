"use client";

import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { SearchTrigger } from "@/components/search";
import { useSearch } from "./SearchProvider";
import MenuButton from "@/components/navigation/MenuButton";

type DesktopActionsProps = {
  mobileOpen: boolean;
  onMobile: () => void;
};

export default function DesktopActions({
  mobileOpen,
  onMobile,
}: DesktopActionsProps) {
  const { openSearch } = useSearch();

  return (
    <div className="flex items-center gap-3">

      {/* Search */}

      <SearchTrigger onOpen={openSearch} />

      {/* Contact */}

      <Link
        href="/contact"
        className="
          hidden
          rounded-xl
          border
          border-slate-300
          px-5
          py-3
          text-sm
          font-semibold
          transition
          hover:border-emerald-700
          hover:text-emerald-700
          lg:inline-flex
        "
      >
        Contact
      </Link>

      {/* Become a Member */}

      <Link
        href="/membership"
        className="
          hidden
          rounded-xl
          bg-emerald-700
          px-6
          py-3
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-emerald-800
          xl:inline-flex
        "
      >
        Become a Member
      </Link>

      {/* Support */}

      <Link
        href="/support"
        className="
          hidden
          items-center
          gap-2
          rounded-xl
          bg-slate-900
          px-6
          py-3
          text-sm
          font-semibold
          text-white
          transition
          hover:bg-slate-800
          xl:inline-flex
        "
      >
        <HeartHandshake size={16} />
        Support
      </Link>

      {/* Mobile Menu */}

      <MenuButton
        open={mobileOpen}
        onClick={onMobile}
      />

    </div>
  );
}