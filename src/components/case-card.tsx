import Link from "next/link"

import type { Case } from "@/content"
import { cn } from "@/lib/utils"

const statusTone: Record<Case["status"]["tone"], string> = {
  production: "text-green-700",
  development: "text-primary",
  internal: "text-muted-foreground",
}

export function CaseCard({ item }: { item: Case }) {
  return (
    <Link
      href={`/cases/${item.slug}`}
      className="flex flex-col gap-2.5 rounded-xl border p-6 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span
        className={cn(
          "font-mono text-xs tracking-wide uppercase",
          statusTone[item.status.tone]
        )}
      >
        {item.status.label}
      </span>
      <span className="text-xl font-bold tracking-tight">{item.title}</span>
      <span className="text-sm text-foreground/80">{item.tagline}</span>
      <span className="mt-auto pt-1.5 font-mono text-xs text-muted-foreground">
        {item.stack.slice(0, 4).join(" · ")}
      </span>
    </Link>
  )
}
