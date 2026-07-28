"use client";

import Link from "next/link";

export default function UtilityBar() {
  return (
    <div className="hidden border-b border-slate-200 bg-slate-950 text-white lg:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-sm lg:px-8">

        <div className="flex items-center gap-6">
          <span>info@nicrg.org</span>
          <span>Abuja, Nigeria</span>
        </div>

        <div className="flex items-center gap-6">

          <Link
            href="/news"
            className="transition hover:text-emerald-400"
          >
            News
          </Link>

          <Link
            href="/events"
            className="transition hover:text-emerald-400"
          >
            Events
          </Link>

          <Link
            href="/careers"
            className="transition hover:text-emerald-400"
          >
            Careers
          </Link>

        </div>

      </div>
    </div>
  );
}