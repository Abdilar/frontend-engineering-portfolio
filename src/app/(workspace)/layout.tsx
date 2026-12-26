import { IWorkspaceProps } from "./layout.model";

export default function WorkspaceLayout({children}: IWorkspaceProps) {
  return (
    <main>
      <aside>Sidebar</aside>
      {children}
    </main>
  )
}