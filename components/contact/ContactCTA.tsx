/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Contact Component
 * Component: ContactCTA
 * --------------------------------------------------------
 */

import Section from "@/components/ui/Section";
import CTA from "@/components/ui/CTA";

import { contact } from "@/content";

export default function ContactCTA() {
  return (
    <section id="contact-cta">
      <Section background="gradient">
        <CTA
          title={contact.cta.title}
          description={contact.cta.description}
          primaryButton={contact.cta.primaryButton}
          secondaryButton={contact.cta.secondaryButton}
        />
      </Section>
    </section>
  );
}