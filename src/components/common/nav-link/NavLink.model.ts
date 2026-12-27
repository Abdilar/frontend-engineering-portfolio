import { Route } from "next"
import { ReactNode } from "react"

export interface INavLinkProps {
  href: Route
  children: ReactNode
  exact?: boolean
}