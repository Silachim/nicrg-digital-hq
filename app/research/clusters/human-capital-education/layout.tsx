import type { ReactNode } from "react";

export default function HumanCapitalEducationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-background text-foreground">
      {children}
    </div>
  );
}