import type { Milestone } from "@/content"

export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="flex flex-col border-b">
      {items.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="flex flex-wrap gap-x-7 gap-y-1 border-t py-5"
        >
          <p className="basis-44 font-mono text-[13px] text-muted-foreground">
            {item.period}
          </p>
          <div className="min-w-0 flex-1 basis-80">
            <p className="text-[17px] font-semibold">{item.title}</p>
            <p className="text-[15px] text-foreground/80">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
