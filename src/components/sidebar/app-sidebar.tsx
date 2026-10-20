import Image from "next/image"
import Link from "next/link"
import { FolderKanban, GalleryVerticalEnd, GraduationCap, House, Mail, Server, User } from "lucide-react"
import { Suspense } from "react"

import { ExtLink } from "@/components/ext-link"
import { NavItems, SidebarNav, type NavEntry } from "@/components/sidebar/sidebar-nav"
import { buttonVariants } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { getCases, getProfile } from "@/content"

export async function AppSidebar() {
  const [profile] = await Promise.all([getProfile(), getCases()])
  
  const items: NavEntry[] = [
    { href: "/", label: "Início", icon: <House /> },
    {
      href: "/cases",
      label: "Cases",
      icon: <FolderKanban />,
    },
    { href: "/docencia", label: "Docência", icon: <GraduationCap /> },
    { href: "/sobre", label: "Sobre", icon: <User /> },
    { href: "/contato", label: "Contato", icon: <Mail /> },
  ]

  return (
    <Sidebar>

      <SidebarHeader className="p-2 pt-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="h-16 gap-3 px-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Server className="size-5" />
              </div>
              <div className="flex flex-col gap-1 leading-none">
                <span className="text-base font-semibold">{profile.name}</span>
                <span className="text-[13px] opacity-70">Programador e Professor</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <Suspense fallback={<NavItems items={items} pathname={null} />}>
          <SidebarNav items={items} />
        </Suspense>
      </SidebarContent>

      <SidebarFooter className="gap-3 border-t border-sidebar-border p-6">
        <a
          href={`mailto:${profile.email}`}
          className="text-sm break-all text-sidebar-link hover:underline"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-4 text-sm">
          <ExtLink href={profile.links.linkedin} className="text-sidebar-foreground">
            LinkedIn
          </ExtLink>
          <ExtLink href={profile.links.github} className="text-sidebar-foreground">
            GitHub
          </ExtLink>
        </div>
        <a
          href={profile.links.academy}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "academy", size: "cta" })}
        >
          Techs Academy ↗
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </SidebarFooter>
    </Sidebar>
  )
}
