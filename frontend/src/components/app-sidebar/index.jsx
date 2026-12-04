import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"

import { House, LibraryBig, ListMusic, Settings, Accessibility, CirclePersonArmsSpread } from "lucide-react"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <h2 className="p-4 font-bold">Sonora</h2>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <button className="
              w-full flex items-center gap-3
              rounded-md px-3 py-2
              text-sm text-muted-foreground
              hover:bg-accent hover:text-accent-foreground
              transition-colors
            ">
            <House size={18} />
            <span>Início</span>
          </button>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <p className="p-4">Configurações</p>
      </SidebarFooter>
    </Sidebar>
  );
}