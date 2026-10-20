import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { Timeline } from "@/components/timeline"
import { buttonVariants } from "@/components/ui/button"
import { getProfile, getTeaching } from "@/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Docência",
  description:
    "Disciplinas, filosofia de ensino, método em sala e o Techs Academy.",
}

export default async function TeachingPage() {
  const [teaching, profile] = await Promise.all([getTeaching(), getProfile()])
  const { academy } = teaching

  return (
    <>
      <PageHeader
        eyebrow="03 / Docência"
        title="Ensino o que construo"
        lead={teaching.lead}
      />

      <section aria-labelledby="h-atuacao" className="flex flex-col gap-4 pb-14">
        <h2 id="h-atuacao" className="text-[22px] font-bold tracking-tight">
          Atuação · Instituto Loide Martha
        </h2>
        <Timeline items={teaching.positions} />
      </section>

      <section aria-labelledby="h-disciplinas" className="flex flex-col gap-4 pb-14">
        <h2 id="h-disciplinas" className="text-[22px] font-bold tracking-tight">
          Disciplinas
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {teaching.subjects.map((subject) => (
            <li
              key={subject.title}
              className="flex flex-col gap-2 rounded-xl border p-5.5"
            >
              <p className="font-mono text-xs text-muted-foreground">{subject.level}</p>
              <h3 className="text-[17px] font-bold">{subject.title}</h3>
              <p className="text-[15px] text-foreground/80">{subject.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="h-pilares"
        className="mb-14 flex flex-col gap-6 rounded-2xl bg-muted px-8 py-9"
      >
        <h2 id="h-pilares" className="text-[22px] font-bold tracking-tight">
          Filosofia de ensino, nesta ordem
        </h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
          {teaching.pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="flex flex-col gap-1.5 border-t-2 border-primary pt-4"
            >
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="text-[15px] text-foreground/80">{pillar.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="h-metodo" className="flex flex-col gap-4 pb-14">
        <h2 id="h-metodo" className="text-[22px] font-bold tracking-tight">
          {teaching.method.title}
        </h2>
        <p className="max-w-[62ch] text-foreground/80">{teaching.method.lead}</p>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
          {teaching.method.steps.map((step) => (
            <li
              key={step.label}
              className={cn(
                "rounded-[10px] p-4",
                step.emphasis
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10"
              )}
            >
              <p
                className={cn(
                  "font-mono text-xs",
                  step.emphasis ? "opacity-90" : "text-primary"
                )}
              >
                {step.label}
              </p>
              <p className="text-[15px] font-semibold">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="h-academy"
        className="mb-14 flex flex-col gap-5.5 rounded-2xl border border-amber-200 bg-amber-50 px-8 py-9"
      >
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-xs tracking-widest text-amber-800 uppercase">
            {academy.eyebrow}
          </p>
          <h2
            id="h-academy"
            className="text-2xl leading-snug font-bold tracking-tight"
          >
            {academy.title}
          </h2>
          <p className="text-foreground/80">{academy.lead}</p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
          {academy.cycles.map((cycle) => (
            <li
              key={cycle.label}
              className="rounded-[10px] border border-amber-200 bg-background p-4"
            >
              <p className="font-mono text-xs text-amber-800">{cycle.label}</p>
              <p className="text-[15px] font-semibold">{cycle.title}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-[15px] text-foreground/80">
            <span className="font-semibold text-foreground">Módulo de abertura:</span>{" "}
            {academy.opening}
          </p>
          <a
            href={profile.links.academyCourse}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "academy", size: "cta" })}
          >
            Ver o curso na Hotmart ↗
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="h-palestras" className="flex flex-col gap-4 pb-8">
        <h2 id="h-palestras" className="text-[22px] font-bold tracking-tight">
          Palestras
        </h2>
        <ul className="flex flex-col gap-3">
          {teaching.talks.map((talk) => (
            <li
              key={talk.title}
              className="flex flex-wrap gap-x-6 gap-y-1.5 rounded-xl border p-5.5"
            >
              <p className="basis-20 font-mono text-[13px] text-muted-foreground">
                {talk.year}
              </p>
              <div className="flex min-w-0 flex-1 basis-90 flex-col gap-1">
                <p className="text-[17px] font-semibold">{talk.title}</p>
                <p className="text-[15px] text-foreground/80">{talk.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
