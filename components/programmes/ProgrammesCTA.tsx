/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Programmes Component
 * Component: ProgrammesCTA
 * Version: 2.1.0
 *
 * Purpose:
 * Provides programme-level call-to-action section.
 * --------------------------------------------------------
 */

import CTA from "@/components/ui/CTA";

import type { CTAProps } from "@/components/ui/CTA";

export type ProgrammesCTAProps = CTAProps;

export default function ProgrammesCTA(
  props: ProgrammesCTAProps
) {
  return (
    <CTA
      {...props}
    />
  );
}