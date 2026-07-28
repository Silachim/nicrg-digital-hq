import Card from "@/components/ui/Card";

import type {
  PublicationTimelineItem,
} from "./types";

type PublicationTimelineProps = {
  badge: string;

  title: string;

  description: string;

  items: readonly PublicationTimelineItem[];
};

export default function PublicationTimeline({
  items,
}: PublicationTimelineProps) {
  return (
    <div className="space-y-8">
      {items.map((item) => (
        <Card key={`${item.year}-${item.title}`}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
            {item.year}
          </p>

          <h3 className="mt-3 text-2xl font-bold">
            {item.title}
          </h3>

          <p className="mt-4 text-slate-600">
            {item.description}
          </p>

          {item.status && (
            <span className="mt-4 inline-block rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              {item.status}
            </span>
          )}
        </Card>
      ))}
    </div>
  );
}