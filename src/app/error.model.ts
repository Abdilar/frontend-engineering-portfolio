export interface IErrorProps {
  reset: VoidFunction;
}

export interface IGlobalErrorProps {
  error: Error & { digest?: string };
  reset: VoidFunction;
}
