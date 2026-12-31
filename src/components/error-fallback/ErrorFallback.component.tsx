import { IErrorFallbackProps } from "./ErrorFallback.model";

export const ErrorFallback = ({
  title,
  description,
  onRetry,
}: IErrorFallbackProps) => {
  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>
      <button type="button" onClick={onRetry}>
        Try Again
      </button>
    </section>
  );
};
