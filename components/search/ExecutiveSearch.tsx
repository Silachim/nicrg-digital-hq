"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Search,
  X,
  FileText,
  BookOpen,
  Users,
  FolderOpen,
  Newspaper,
  Calendar,
  ArrowRight,
} from "lucide-react";

const quickLinks = [
  {
    title: "Publications",
    icon: FileText,
    href: "/publications",
  },
  {
    title: "Books",
    icon: BookOpen,
    href: "/publications/books",
  },
  {
    title: "Experts",
    icon: Users,
    href: "/experts",
  },
  {
    title: "Projects",
    icon: FolderOpen,
    href: "/projects",
  },
  {
    title: "News",
    icon: Newspaper,
    href: "/news",
  },
  {
    title: "Events",
    icon: Calendar,
    href: "/events",
  },
];

type ExecutiveSearchProps = {
  onClose: () => void;
};

export default function ExecutiveSearch({
  onClose,
}: ExecutiveSearchProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm">
      <div className="mx-auto mt-24 w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center border-b border-slate-200 px-6 py-5">
          <Search
            className="mr-4 text-slate-400"
            size={22}
          />

          <input
            autoFocus
            type="text"
            placeholder="Search publications, experts, projects, programmes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-lg outline-none"
          />

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}

        <div className="grid gap-10 p-8 lg:grid-cols-2">

          <div>

            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-500">
              Explore
            </h3>

            <div className="space-y-3">
              {quickLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-emerald-700 hover:bg-emerald-50"
                >
                  <div className="flex items-center gap-3">
                    <item.icon
                      size={20}
                      className="text-emerald-700"
                    />

                    <span className="font-medium">
                      {item.title}
                    </span>
                  </div>

                  <ArrowRight size={18} />
                </Link>
              ))}
            </div>

          </div>

          <div>

            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-500">
              Popular Searches
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Artificial Intelligence",
                "Education",
                "Governance",
                "Health",
                "Climate",
                "Policy Briefs",
                "Working Papers",
                "Research Projects",
              ].map((item) => (
                <button
                  key={item}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm transition hover:border-emerald-700 hover:bg-emerald-50"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-slate-50 p-6">

              <h4 className="font-semibold">
                Executive Search
              </h4>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Search across publications,
                researchers,
                programmes,
                projects,
                news,
                events,
                policy briefs,
                reports,
                books,
                educational resources,
                and institutional knowledge.
              </p>

              <div className="mt-6 text-sm text-slate-500">
                Shortcut:
                <span className="ml-2 rounded border px-2 py-1">
                  Ctrl + K
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}