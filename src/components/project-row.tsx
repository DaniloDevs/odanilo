import { ExtLink } from "@/components/ext-link"
import type { OtherProject } from "@/content"
import { cn } from "@/lib/utils"

export function ProjectRow({ item }: { item: OtherProject }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 border-b py-5">
      <div className="flex min-w-0 flex-1 basis-90 flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h3 className="text-lg font-bold">{item.name}</h3>
          <span
            className={cn(
              "font-mono text-xs",
              item.highlight ? "text-amber-800" : "text-muted-foreground"
            )}
          >
            {item.tag}
          </span>
        </div>
        <p className="text-[15px] text-foreground/80">{item.summary}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {item.stack.join(" · ")}
        </p>
      </div>
      {item.links.length ? (
        <div className="flex items-center gap-4 text-sm">
          {item.links.map((link) => (
            <ExtLink key={link.href} href={link.href}>
              {link.label}
            </ExtLink>
          ))}
        </div>
      ) : null}
    </div>
  )
}
