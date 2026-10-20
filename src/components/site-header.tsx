import Link from "next/link"

import { SidebarTrigger } from "@/components/ui/sidebar"

export function SiteHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
      <SidebarTrigger className="-ml-1 size-11" aria-label="Abrir menu" />
      <Link href="/" className="font-mono text-sm font-medium">
        danilo.romão
      </Link>
    </header>
  )
}
