'use client'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { usePathname } from "next/navigation";
import { House, LibraryBig, ListMusic, Palette, Compass, Settings, Accessibility, CirclePersonArmsSpread, LogOut, Star, Ticket } from "lucide-react";
import CTASidebar from "../CTA-sidebar";

export function AppSidebar() {
  const url = usePathname();
  return (
    <Sidebar >
      <SidebarHeader>
        <h1 className="p-4 font-bold font-grotesk">Sonora</h1>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup
          className={`
        gap-1
        `}>
          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            text-sm
            transition-all duration-200
            rounded-sm
            ${url === "/"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}
          >
            <House size={18} />
            <span>Início</span>
          </button>

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/explorador"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <Compass size={18} />
            <span>Explorador</span>
          </button>

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/meusIngressos"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <Ticket size={18} />
            <span>Meus ingressos</span>
          </button>

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/favoritos"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <Star size={18} />
            <span>Favoritos</span>
          </button>

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/personalizacao"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <Palette size={18} />
            <span>Personalização</span>
          </button>

          <div className="border-t border-border my-4" />

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/personalizacao"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <Settings size={18} />
            <span>Configurações</span>
          </button>

          <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            ${url === "/personalizacao"
              ? "bg-orange-600/20 text-orange-400 shadow-sm "
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }
          `}
            style={{ borderRadius: "6px" }}>
            <CirclePersonArmsSpread size={18} />
            <span>Acessibilidade</span>
          </button>

        </SidebarGroup>

        <CTASidebar />
      </SidebarContent>

      <SidebarFooter>
        <button className={`
            w-full flex items-center gap-3
            font-manrope font-medium
            px-3 py-2.5
            rounded-md
            text-sm
            transition-all duration-200
            bg-red-600/70
            hover:-translate-y-0.5
            hover:shadow-md shadow-red-500/30
          `}
          style={{ borderRadius: "6px" }}>
          <LogOut size={18} />
          <span>Sair</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}