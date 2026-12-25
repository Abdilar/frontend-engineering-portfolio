import { IWorkspaceProps } from "./layout.model";

export default function WorkspaceLayout({children}: IWorkspaceProps) {
  return (
    <div>
      <aside>Sidebar</aside>
      {children}
    </div>
  )
}