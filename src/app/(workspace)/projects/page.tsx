import { Suspense } from "react";
import ProjectsLoading from "./loading";
import { connection } from "next/server";

export default async function ProjectsPage() {
  await connection()

  await new Promise((resolve) => {
    setTimeout(resolve, 3000)
  })
  
  return (
    <Suspense fallback={<ProjectsLoading />}>
      <main>Projects Page</main>
    </Suspense>
  );
}
