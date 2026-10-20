import type { Metadata } from "next"
import type { ReactNode } from "react"

import { CaseCard } from "@/components/case-card"
import { PageHeader } from "@/components/page-header"
import { ProjectRow } from "@/components/project-row"
import { getCases, getOtherProjects, getStudies } from "@/content"

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Sistemas em produção, entregas para clientes e estudos: problema, decisões e trade-offs.",
}

function Group({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-5 pb-14">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-b pb-3">
        <h2 id={id} className="text-[22px] font-bold tracking-tight">
          {title}
        </h2>
        {note ? (
          <span className="font-mono text-[13px] text-muted-foreground">{note}</span>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export default async function CasesPage() {
  const [cases, otherProjects, studies] = await Promise.all([
    getCases(),
    getOtherProjects(),
    getStudies(),
  ])

  return (
    <>
      <PageHeader
        eyebrow="02 / Cases"
        title="Sistemas em produção, entregas para clientes e estudos"
        lead="Os cases contam o problema, as decisões e os trade-offs. Projetos privados não têm link de código; os públicos estão no GitHub."
      />

      <Group
        id="g-cases"
        title="Cases"
        note={`${cases.length} projetos com estudo completo`}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      </Group>

      <Group id="g-outros" title="Clientes e autorais">
        <div className="flex flex-col">
          {otherProjects.map((item) => (
            <ProjectRow key={item.name} item={item} />
          ))}
        </div>
      </Group>

      <Group
        id="g-estudos"
        title="Estudos"
        note="projetos de curso, para praticar arquitetura e testes"
      >
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
          {studies.map((study) => (
            <li key={study.href}>
              <a
                href={study.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col gap-1.5 rounded-xl bg-muted p-4.5 outline-none hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="font-bold">
                  {study.name} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (abre em nova aba)</span>
                </span>
                <span className="text-sm text-foreground/80">{study.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </Group>
    </>
  )
}
