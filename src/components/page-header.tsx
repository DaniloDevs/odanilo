import type { ReactNode } from "react"

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-4 pt-16 pb-12 md:pt-22">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <h1 className="max-w-[22ch] text-[clamp(2rem,4vw,2.8rem)] leading-[1.15] font-extrabold tracking-tight text-balance">
        {title}
      </h1>
      {lead ? (
        <p className="max-w-[60ch] text-lg text-foreground/80">{lead}</p>
      ) : null}
      {children}
    </header>
  )
}
