import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
          404
        </p>

        <h1 className="mt-6 text-5xl font-bold">
          Research Cluster Not Found
        </h1>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          The research cluster you are looking for does not exist, may have
          been moved, or is currently unavailable.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/research">
            Research Home
          </Button>

          <Button
            href="/research/clusters"
            variant="secondary"
          >
            Browse Research Clusters
          </Button>
        </div>
      </div>
    </main>
  );
}