export const ArticleDetails = async ({
  params,
}: Pick<PageProps<"/writing/[slug]">, "params">) => {
  const { slug } = await params;

  return <div>Article: {slug}</div>;
};
