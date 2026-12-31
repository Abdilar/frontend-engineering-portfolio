"use client";

import { IErrorProps } from "@/app/error.model";
import { ErrorFallback } from "@/components";

export default function ArticleError({ reset }: IErrorProps) {
  return (
    <ErrorFallback
      title="Something went wrong"
      description="Failed to load articles"
      onRetry={reset}
    />
  );
}
