import { ProjectDetails } from "@/components/pages";
import { Suspense } from "react";

export default function ProjectDetailsPage({params}: PageProps<'/projects/[slug]'>) {
  return (
    <Suspense fallback={<span>Project loading...</span>}>
      <ProjectDetails params={params}/>
    </Suspense>
  )
}