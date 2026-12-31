'use client'

import Link from "next/link";
import { INavLinkProps } from "./NavLink.model";
import { usePathname } from "next/navigation";

import style from "./NavLink.module.scss";

export const NavLink = ({ href, children, exact = false }: INavLinkProps) => {
  const pathname = usePathname();

  const isExactMatch = href === pathname;
  const isActive =
    exact || href === "/"
      ? isExactMatch
      : isExactMatch || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={isActive ? style["page--active"] : undefined}
      aria-current={isExactMatch ? "page" : undefined}
    >
      {children}
    </Link>
  );
};
