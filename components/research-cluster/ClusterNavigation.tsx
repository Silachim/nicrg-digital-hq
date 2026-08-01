"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";

export interface ClusterNavigationItem {
  id: string;
  label: string;
}

interface ClusterNavigationProps {
  items?: ClusterNavigationItem[];
  className?: string;
}

const DEFAULT_ITEMS: ClusterNavigationItem[] = [
  { id: "research-areas", label: "Research Areas" },
  { id: "overview", label: "Overview" },
  { id: "themes", label: "Themes" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "partnerships", label: "Partnerships" },
  { id: "impact", label: "Impact" },
  { id: "leadership", label: "Leadership" },
  { id: "resources", label: "Resources" },
  { id: "news", label: "News" },
  { id: "opportunities", label: "Opportunities" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export default function ClusterNavigation({
  items = DEFAULT_ITEMS,
  className,
}: ClusterNavigationProps) {
  const [active, setActive] = useState(items[0]?.id);

  const observerOptions = useMemo(
    () => ({
      root: null,
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0,
    }),
    []
  );

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items, observerOptions]);

  return (
    <nav
      className={clsx(
        "sticky top-20 z-40 border-b border-gray-200 bg-white/95 backdrop-blur",
        className
      )}
      aria-label="Cluster Navigation"
    >
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            scroll
            className={clsx(
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
              active === item.id
                ? "border-primary bg-primary text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-primary hover:text-primary"
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}