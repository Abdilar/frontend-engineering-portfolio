import { NotFoundFallback } from "@/components"

export default function ProjectNotFound() {
  return (
    <NotFoundFallback
      title="Project not found"
      description="The requested project does not exist."
      href="/projects"
      linkLabel="Back to projects"
    />
  )
}