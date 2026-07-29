/**
 * --------------------------------------------------------
 * NICRG Leadership Module
 * Component: LeadershipFAQ
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

export type LeadershipFAQItem = {
  question: string;
  answer: string;
};

export type LeadershipFAQProps = {
  badge: string;
  title: string;
  description: string;
  faqs: LeadershipFAQItem[];
};

export default function LeadershipFAQ({
  badge,
  title,
  description,
  faqs,
}: LeadershipFAQProps) {
  return (
    <Section background="slate">
      <SectionHeader
        badge={badge}
        title={title}
        description={description}
      />

      <div className="mx-auto mt-16 max-w-4xl space-y-6">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <summary className="cursor-pointer text-lg font-semibold text-slate-900">
              {faq.question}
            </summary>

            <p className="mt-5 leading-8 text-slate-600">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}