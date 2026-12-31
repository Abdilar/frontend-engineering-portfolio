
import { Suspense } from "react";
import ProjectDetailsLoading from "./loading";
import { ProjectDetails } from "./_components";

export default function ProjectDetailsPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectDetailsLoading />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}
