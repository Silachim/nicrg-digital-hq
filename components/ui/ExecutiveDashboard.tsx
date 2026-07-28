/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Component: ExecutiveDashboard
 * Version: 2.0.0
 *
 * Purpose:
 * Standard executive dashboard used throughout NICRG.
 * --------------------------------------------------------
 */

import type { ReactNode } from "react";

import Section from "@/components/ui/Section";
import DashboardHeader from "@/components/ui/DashboardHeader";
import DashboardStatisticStrip from "@/components/ui/DashboardStatisticStrip";
import DashboardPanel from "@/components/ui/DashboardPanel";

type Metric = {
  value: string | number;
  title: string;
  category?: string;
  status?: string;
};

type Indicator = {
  title: string;
  value: string | number;
  status?: string;
  color?: string;
};

type Outlook = {
  phase?: string;
  priority?: string;
  milestone?: string;
  vision?: string;
};

type Footer = {
  lastUpdated?: string;
  reportingCycle?: string;
  framework?: string;
  version?: string;
};

export type ExecutiveDashboardProps = {
  badge: string;
  title: string;
  description: string;

  metrics?: Metric[];
  indicators?: Indicator[];
  outlook?: Outlook;
  footer?: Footer;

  children?: ReactNode;
};

export default function ExecutiveDashboard({
  badge,
  title,
  description,
  metrics = [],
  indicators = [],
  outlook,
  footer,
  children,
}: ExecutiveDashboardProps) {
  return (
    <>
      <Section background="gradient">
        <DashboardHeader
          badge={badge}
          title={title}
          description={description}
        />
      </Section>

      {metrics.length > 0 && (
        <Section background="white">
          <DashboardStatisticStrip
            stats={metrics.map((metric) => ({
              label: metric.title,
              value: metric.value,
            }))}
          />
        </Section>
      )}

      <Section background="slate">
        <DashboardPanel
          badge="Executive Overview"
          title={title}
          description={description}
        >
          {children}
        </DashboardPanel>
      </Section>

      {(indicators.length > 0 || outlook || footer) && (
        <Section background="white">
          <DashboardPanel
            badge="Executive Insights"
            title="Performance Snapshot"
          >
            {indicators.length > 0 && (
              <div className="space-y-4">
                {indicators.map((indicator) => (
                  <div
                    key={indicator.title}
                    className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <h4 className="font-semibold">
                        {indicator.title}
                      </h4>

                      {indicator.status && (
                        <p className="text-sm text-slate-500">
                          {indicator.status}
                        </p>
                      )}
                    </div>

                    <span className="text-2xl font-bold text-emerald-700">
                      {indicator.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {outlook && (
              <div className="mt-10 rounded-xl bg-slate-50 p-6">
                <h3 className="text-xl font-semibold">
                  Strategic Outlook
                </h3>

                <div className="mt-4 space-y-2 text-slate-600">
                  {outlook.phase && (
                    <p>
                      <strong>Phase:</strong> {outlook.phase}
                    </p>
                  )}

                  {outlook.priority && (
                    <p>
                      <strong>Priority:</strong> {outlook.priority}
                    </p>
                  )}

                  {outlook.milestone && (
                    <p>
                      <strong>Milestone:</strong> {outlook.milestone}
                    </p>
                  )}

                  {outlook.vision && (
                    <p>
                      <strong>Vision:</strong> {outlook.vision}
                    </p>
                  )}
                </div>
              </div>
            )}

            {footer && (
              <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
                {footer.framework && (
                  <p>
                    <strong>Framework:</strong> {footer.framework}
                  </p>
                )}

                {footer.version && (
                  <p>
                    <strong>Version:</strong> {footer.version}
                  </p>
                )}

                {footer.reportingCycle && (
                  <p>
                    <strong>Reporting Cycle:</strong>{" "}
                    {footer.reportingCycle}
                  </p>
                )}

                {footer.lastUpdated && (
                  <p>
                    <strong>Last Updated:</strong>{" "}
                    {footer.lastUpdated}
                  </p>
                )}
              </div>
            )}
          </DashboardPanel>
        </Section>
      )}
    </>
  );
}