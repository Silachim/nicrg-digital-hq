/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Research Clusters Module
 * Component: ClusterFAQ
 * Version: 1.0.0
 *
 * Purpose:
 * Provides answers to frequently asked
 * questions about a Strategic Research
 * Cluster, including collaboration,
 * research activities, funding,
 * publications, and engagement.
 * --------------------------------------------------------
 */

"use client";

import { useState } from "react";

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";

type FAQItem = {
  id: string;

  question: string;

  answer: string;

  category:
    | "General"
    | "Research"
    | "Collaboration"
    | "Funding"
    | "Publications"
    | "Students";
};

type ClusterFAQProps = {
  badge: string;

  title: string;

  description: string;

  faqs: FAQItem[];
};

export default function ClusterFAQ({
  badge,
  title,
  description,
  faqs,
}: ClusterFAQProps) {
  const [openId, setOpenId] =
    useState<string | null>(null);

  return (
    <Section
      id="cluster-faq"
      background="muted"
    >
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-8 max-w-5xl text-center">
        <p className="text-lg leading-9 text-slate-600">
          Find answers to common questions about this
          Strategic Research Cluster, including its
          research agenda, partnerships,
          opportunities, publications, funding,
          student engagement, and institutional
          collaboration.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-5xl space-y-6">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <Card
              key={faq.id}
              className="overflow-hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenId(
                    isOpen ? null : faq.id,
                  )
                }
                className="flex w-full items-center justify-between gap-6 text-left"
              >
                <div className="flex items-start gap-4">
                  <HelpCircle className="mt-1 h-6 w-6 shrink-0 text-emerald-700" />

                  <div>
                    <Badge variant="secondary">
                      {faq.category}
                    </Badge>

                    <h3 className="mt-3 text-xl font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                {isOpen ? (
                  <ChevronUp className="h-6 w-6 shrink-0 text-slate-500" />
                ) : (
                  <ChevronDown className="h-6 w-6 shrink-0 text-slate-500" />
                )}
              </button>

              {isOpen && (
                <div className="mt-8 border-t border-slate-200 pt-8">
                  <p className="leading-9 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {faqs.length === 0 && (
        <div className="mt-16">
          <Card className="text-center">
            <HelpCircle className="mx-auto h-16 w-16 text-emerald-700" />

            <h3 className="mt-6 text-3xl font-bold text-slate-900">
              Frequently Asked Questions
            </h3>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-9 text-slate-600">
              Questions and answers relating to this
              Strategic Research Cluster will be added
              as research programmes, partnerships,
              publications, funding opportunities,
              and institutional activities continue
              to expand.
            </p>
          </Card>
        </div>
      )}

      <div className="mx-auto mt-20 max-w-5xl rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-10 text-center text-white">
        <h3 className="text-3xl font-bold">
          Still Have Questions?
        </h3>

        <p className="mx-auto mt-6 max-w-4xl text-lg leading-9 text-emerald-50">
          If your question is not answered here,
          please contact the Cluster Leadership Team
          or the NICRG Secretariat. We welcome
          enquiries from researchers, universities,
          policymakers, industry, development
          partners, students, media organizations,
          and members of the public interested in
          collaborating with this Strategic Research
          Cluster.
        </p>
      </div>
    </Section>
  );
}