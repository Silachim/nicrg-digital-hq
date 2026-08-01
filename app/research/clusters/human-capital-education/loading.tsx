import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";

export default function Loading() {
  return (
    <Section background="white">
      <div className="mx-auto max-w-7xl animate-pulse space-y-8">

        <div className="h-12 w-96 rounded-lg bg-slate-200" />

        <div className="h-6 w-full rounded bg-slate-200" />

        <div className="h-6 w-4/5 rounded bg-slate-200" />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {Array.from({ length: 6 }).map((_, index) => (

            <Card key={index}>

              <div className="h-12 w-12 rounded-full bg-slate-200" />

              <div className="mt-6 h-6 rounded bg-slate-200" />

              <div className="mt-4 h-4 rounded bg-slate-200" />

              <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />

            </Card>

          ))}

        </div>

      </div>
    </Section>
  );
}