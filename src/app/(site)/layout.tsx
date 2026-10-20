import { AppSidebar } from "@/components/sidebar/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="mx-auto w-full max-w-360 px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
