export const ProjectDetails = async ({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) => {
  const { slug } = await params;

  return <div>Project: {slug}</div>;
};
