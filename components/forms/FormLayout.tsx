"use client";

import { ReactNode } from "react";

type FormLayoutProps = {
  badge: string;
  title: string;
  description: string;
  children: ReactNode;
  sidebar?: ReactNode;
};

export default function FormLayout({
  badge,
  title,
  description,
  children,
  sidebar,
}: FormLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="bg-gradient-to-r from-[#16324F] via-[#1D4568] to-[#0C8A5A]">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
            {badge}
          </span>

          <h1 className="mt-6 text-5xl font-bold text-white">
            {title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90">
            {description}
          </p>

        </div>

      </section>

      {/* Body */}

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-3">

        <div className="lg:col-span-2">

          <div className="rounded-3xl bg-white p-10 shadow-sm">
            {children}
          </div>

        </div>

        <aside>

          {sidebar}

        </aside>

      </section>

    </main>
  );
}