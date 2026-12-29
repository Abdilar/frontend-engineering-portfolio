import { ProjectDetails } from "@/components/pages";
import { Suspense } from "react";
import ProjectDetailsLoading from "./loading";

export default function ProjectDetailsPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectDetailsLoading />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}
