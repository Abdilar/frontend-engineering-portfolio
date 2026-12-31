import { NotFoundFallback } from "@/components";

export default function ArticleNotFound() {
  return (
    <NotFoundFallback 
      title="Article not found"
      description="The requested article does not exist."
      href="/writing"
      linkLabel="Back to articles"
    />
  )
}