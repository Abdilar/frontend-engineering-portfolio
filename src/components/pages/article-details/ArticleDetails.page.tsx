import { ARTICLE_SLUGS } from "@/constants";
import { notFound } from "next/navigation";

export const ArticleDetails = async ({
  params,
}: Pick<PageProps<"/writing/[slug]">, "params">) => {
  const { slug } = await params;

  if (!ARTICLE_SLUGS.includes(slug)) {
    notFound()
  }

  return <div>Article: {slug}</div>;
};
