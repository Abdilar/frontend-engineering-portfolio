import { Suspense } from "react";
import { ArticleDetails } from "./_components";
import ArticleDetailsLoading from "./loading";

export default function ArticleDetailsPage({
  params,
}: PageProps<"/writing/[slug]">) {
  return (
    <Suspense fallback={<ArticleDetailsLoading />}>
      <ArticleDetails params={params} />
    </Suspense>
  );
}
