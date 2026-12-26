import { ArticleDetails } from "@/components/pages";
import { Suspense } from "react";

export default function ArticleDetailsPage({
  params,
}: PageProps<"/writing/[slug]">) {
  return (
    <Suspense fallback={<span>loading articles...</span>}>
      <ArticleDetails params={params} />
    </Suspense>
  );
}
