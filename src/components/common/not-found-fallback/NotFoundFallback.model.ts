import { Route } from "next"

export interface INotFoundFallbackProps {
  title: string
  description: string
  href: Route
  linkLabel: string
}