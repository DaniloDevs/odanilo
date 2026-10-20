import type { CaseSection, FlowStep } from "@/content"
import { cn } from "@/lib/utils"

function Eyebrow({ index, kicker }: { index: number; kicker?: string }) {
  const number = String(index + 1).padStart(2, "0")
  return (
    <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
      {kicker ? `${number} · ${kicker}` : number}
    </p>
  )
}

const stepTone: Record<NonNullable<FlowStep["tone"]> | "default", string> = {
  default: "border bg-background",
  accent: "border-2 border-primary bg-background",
  dark: "bg-sidebar text-sidebar-accent-foreground",
}

function Flow({
  steps,
  facts,
}: {
  steps: FlowStep[]
  facts?: { label: string; value: string }[]
}) {
  return (
    <div className="flex flex-col gap-7 rounded-2xl bg-muted p-7">
      <ol className="flex flex-wrap items-stretch justify-center gap-3">
        {steps.map((step, index) => (
          <li key={step.title} className="contents">
            {index > 0 ? (
              <div className="flex flex-col items-center justify-center text-center">
                {step.via ? (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {step.via}
                  </span>
                ) : null}
                <span aria-hidden="true" className="text-2xl leading-none text-primary">
                  →
                </span>
              </div>
            ) : null}
            <div
              className={cn(
                "flex max-w-56 min-w-36 flex-1 basis-40 flex-col gap-1 rounded-xl p-4",
                stepTone[step.tone ?? "default"]
              )}
            >
              {step.kicker ? (
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    step.tone === "dark" ? "opacity-70" : "text-muted-foreground"
                  )}
                >
                  {step.kicker}
                </span>
              ) : null}
              <span className="text-[15px] font-bold">{step.title}</span>
              {step.description ? (
                <span
                  className={cn(
                    "text-[13px]",
                    step.tone === "dark" ? "opacity-80" : "text-foreground/80"
                  )}
                >
                  {step.description}
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {facts?.length ? (
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-xs text-muted-foreground uppercase">
                {fact.label}
              </dt>
              <dd className="text-[15px] font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  )
}

export function CaseSections({ sections }: { sections: CaseSection[] }) {
  return (
    <div className="flex flex-col gap-14">
      {sections.map((section, index) => {
        const id = `secao-${index + 1}`
        return (
          <section
            key={section.title}
            aria-labelledby={id}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2.5">
              <Eyebrow index={index} kicker={section.kicker} />
              <h2 id={id} className="text-[22px] font-bold tracking-tight">
                {section.title}
              </h2>
            </div>

            {section.type === "text" ? (
              <div className="flex max-w-[64ch] flex-col gap-3 text-[17px] text-foreground/80">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            {section.type === "flow" ? (
              <Flow steps={section.steps} facts={section.facts} />
            ) : null}

            {section.type === "decisions" ? (
              <ul className="flex flex-col border-b">
                {section.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-wrap gap-x-7 gap-y-1.5 border-t py-4.5"
                  >
                    <h3 className="basis-60 text-base font-bold">{item.title}</h3>
                    <p className="min-w-0 flex-1 basis-85 text-[15px] text-foreground/80">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.type === "list" ? (
              <ul className="flex max-w-[64ch] list-disc flex-col gap-2.5 pl-5 text-foreground/80">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
