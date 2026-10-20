import type { ReactNode } from "react"

export function SectionHeading({
  eyebrow,
  title,
  id,
  action,
}: {
  eyebrow?: string
  title: string
  id?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex flex-col gap-1.5">
        {eyebrow ? (
          <p className="font-mono text-[13px] text-muted-foreground">{eyebrow}</p>
        ) : null}
        <h2 id={id} className="text-3xl leading-tight font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
