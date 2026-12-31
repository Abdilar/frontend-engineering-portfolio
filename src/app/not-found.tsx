import { NotFoundFallback } from "@/components/common";

export default function RootNotFound() {
  return (
    <NotFoundFallback
      title="Page not found"
      description="The requested page does not exist."
      linkLabel="Back to hello"
      href="/"
    />
  )
}