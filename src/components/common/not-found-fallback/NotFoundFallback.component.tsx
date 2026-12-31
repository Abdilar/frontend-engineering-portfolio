import Link from "next/link";
import { INotFoundFallbackProps } from "./NotFoundFallback.model";

export const NotFoundFallback = ({
  title,
  description,
  href,
  linkLabel,
}: INotFoundFallbackProps) => {
  return (
    <section>
      <span>404</span>
      <h2>{title}</h2>
      <p>{description}</p>

      <Link href={href}>{linkLabel}</Link>
    </section>
  );
};
