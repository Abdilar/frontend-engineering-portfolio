import { NavLink } from "..";
import { Suspense } from "react";

export const Header = () => {
  return (
    <header>
      <nav>
        <Suspense fallback={null}>
          <NavLink href="/">_hello</NavLink>
          <NavLink href="/about">_about</NavLink>
          <NavLink href="/projects">_projects</NavLink>
          <NavLink href="/writing">_writing</NavLink>
          <NavLink href="/contact">_contact</NavLink>
        </Suspense>
      </nav>
    </header>
  );
};
