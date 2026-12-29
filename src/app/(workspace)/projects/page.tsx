import { Suspense } from "react";
import ProjectsLoading from "./loading";

export default async function ProjectsPage() {
  return (
    <Suspense fallback={<ProjectsLoading />}>
      <main>Projects Page</main>
    </Suspense>
  );
}
