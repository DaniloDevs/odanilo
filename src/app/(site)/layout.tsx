import type { CSSProperties } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "18rem" } as CSSProperties}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <AppSidebar />
      <SidebarInset id="conteudo" tabIndex={-1}>
        <SiteHeader />
        <div className="mx-auto w-full max-w-240 px-[clamp(1.25rem,5vw,4rem)] pb-24">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
