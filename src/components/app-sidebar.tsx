import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

import { ExtLink } from "@/components/ext-link"
import { NavItems, SidebarNav, type NavEntry } from "@/components/sidebar-nav"
import { buttonVariants } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { getCases, getProfile } from "@/content"

export async function AppSidebar() {
  const [profile, cases] = await Promise.all([getProfile(), getCases()])

  const items: NavEntry[] = [
    { href: "/", label: "Início", number: "01" },
    {
      href: "/cases",
      label: "Cases",
      number: "02",
      children: cases.map((item) => ({
        href: `/cases/${item.slug}`,
        label: item.title,
      })),
    },
    { href: "/docencia", label: "Docência", number: "03" },
    { href: "/sobre", label: "Sobre", number: "04" },
    { href: "/contato", label: "Contato", number: "05" },
  ]

  return (
    <Sidebar>
      <SidebarHeader className="gap-4 p-6">
        <Link
          href="/"
          className="flex flex-col gap-4 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <Image
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            width={408}
            height={612}
            sizes="88px"
            className="size-22 rounded-full bg-sidebar-accent object-cover object-top"
          />
          <span className="flex flex-col gap-1">
            <span className="text-xl font-bold tracking-tight text-sidebar-accent-foreground">
              {profile.name}
            </span>
            <span className="text-sm leading-snug">{profile.role}</span>
            <span className="font-mono text-xs opacity-70">{profile.city}</span>
          </span>
        </Link>
        <p className="flex items-center gap-2 rounded-lg bg-sidebar-accent px-3 py-2 text-[13px]">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-green-500"
          />
          {profile.availability}
        </p>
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
