"use client";

import { ErrorFallback } from "@/components/common";
import { IErrorProps } from "../error.model";

export default function WorkspaceError({ reset }: IErrorProps) {
  return (
    <ErrorFallback
      title="Something went wrong"
      description="Failed to load workspace"
      onRetry={reset}
    />
  );
}
