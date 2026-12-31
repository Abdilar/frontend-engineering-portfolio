import { PROJECT_SLUGS } from "@/constants";
import { notFound } from "next/navigation";

export const ProjectDetails = async ({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) => {
  const { slug } = await params;

  if (!PROJECT_SLUGS.includes(slug)) {
    notFound()
  }

  return <div>Project: {slug}</div>;
};
