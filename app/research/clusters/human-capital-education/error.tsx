"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";

import Button from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({

  error,

  reset,

}: ErrorPageProps) {

  console.error(error);

  return (

    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">

      <div className="max-w-xl text-center">

        <AlertTriangle className="mx-auto h-16 w-16 text-red-600" />

        <h1 className="mt-8 text-4xl font-bold">

          Something went wrong

        </h1>

        <p className="mt-6 leading-8 text-slate-600">

          We were unable to load the Human Capital & Education
          Research Cluster page.

          Please try again.

        </p>

        <div className="mt-10 flex justify-center">

          <Button onClick={reset}>

            <RefreshCcw className="mr-2 h-4 w-4" />

            Try Again

          </Button>

        </div>

      </div>

    </main>

  );

}