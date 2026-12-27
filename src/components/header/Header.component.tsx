import Link from "next/link"

export const Header = () => {
  return (
    <header>
      <nav>
        <Link href="/">_hello</Link>
        <Link href="/about">_about</Link>
        <Link href="/projects" prefetch={false}>_projects</Link>
        <Link href="/writing">_writing</Link>
        <Link href="/contact">_contact</Link>
      </nav>
    </header>
  )
}