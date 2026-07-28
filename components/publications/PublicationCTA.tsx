import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

import type {
  PublicationCTAProps,
} from "./types";


export default function PublicationCTA({
  title,
  description,
  primaryButton,
  secondaryButton,
}: PublicationCTAProps) {
  return (
    <Section background="gradient">
      <div className="mx-auto max-w-4xl text-center">

        <h2 className="text-5xl font-extrabold text-white">
          {title}
        </h2>

        <p className="mt-8 text-xl leading-9 text-slate-200">
          {description}
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Button href={primaryButton.href}>
            {primaryButton.label}
          </Button>

          <Button
            href={secondaryButton.href}
            variant="secondary"
          >
            {secondaryButton.label}
          </Button>

        </div>

      </div>
    </Section>
  );
}