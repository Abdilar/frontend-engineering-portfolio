"use client";

import { IErrorProps } from "@/app/error.model";
import { ErrorFallback } from "@/components";

export default function ProjectsError({ reset }: IErrorProps) {
  return (
    <ErrorFallback
      title="Something went wrong"
      description="Failed to load projects"
      onRetry={reset}
    />
  );
}
