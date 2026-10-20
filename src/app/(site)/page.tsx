import Link from "next/link"

import { CaseCard } from "@/components/case-card"
import { SectionHeading } from "@/components/section-heading"
import { StackChips } from "@/components/stack-chips"
import { buttonVariants } from "@/components/ui/button"
import { getCases, getProfile, getTeaching } from "@/content"

export default async function HomePage() {
  const [profile, cases, teaching] = await Promise.all([
    getProfile(),
    getCases(),
    getTeaching(),
  ])

  const featured = cases.find((item) => item.featured) ?? cases[0]
  const others = cases.filter((item) => item.slug !== featured.slug)
  const featuredDecisions = featured.sections.find(
    (section) => section.type === "decisions"
  )

  return (
    <>
      <section className="flex flex-col gap-6 pt-16 pb-18 md:pt-22">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Início
        </p>
        <h1 className="max-w-[20ch] text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.08] font-extrabold tracking-tight text-balance">
          Desenvolvedor fullstack que{" "}
          <span className="text-primary">diagnostica, estrutura e documenta</span>{" "}
          sistemas.
        </h1>
        <p className="max-w-[56ch] text-[19px] text-foreground/80">
          Node, TypeScript e Next.js. Também ensino o que construo, no curso
          técnico do Instituto Loide Martha e no Techs Academy.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/cases" className={buttonVariants({ size: "cta" })}>
            Ver cases
          </Link>
          <Link
            href={`/cases/${featured.slug}`}
            className={buttonVariants({ variant: "outline", size: "cta" })}
          >
            Ler o case principal
          </Link>
        </div>
        <StackChips items={profile.highlights} />
      </section>

      <section
        aria-labelledby="h-cases"
        className="flex flex-col gap-7 border-t py-18"
      >
        <SectionHeading
          eyebrow="01 / cases"
          title="O que eu construo"
          id="h-cases"
          action={
            <Link href="/cases" className="text-[15px] font-semibold text-primary hover:underline">
              Ver todos os cases
            </Link>
          }
        />

        <article className="flex flex-col gap-5 rounded-2xl bg-muted p-8">
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <span className="rounded bg-primary px-2.5 py-1 text-primary-foreground">
              projeto principal
            </span>
            <span className="rounded border bg-background px-2.5 py-1 text-foreground/80">
              {featured.status.label}
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="flex min-w-0 flex-1 basis-105 flex-col gap-2">
              <h3 className="text-3xl leading-tight font-extrabold tracking-tight">
                {featured.title}
              </h3>
              <p className="text-[17px] text-foreground/90">{featured.summary}</p>
            </div>
            <Link
              href={`/cases/${featured.slug}`}
              className={buttonVariants({ variant: "default", size: "cta" })}
            >
              Ler o case
            </Link>
          </div>
          {featuredDecisions?.type === "decisions" ? (
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              {featuredDecisions.items.slice(0, 3).map((decision) => (
                <li
                  key={decision.title}
                  className="flex flex-col gap-1 rounded-[10px] bg-background px-4.5 py-4"
                >
                  <p className="text-[15px] font-semibold">{decision.title}</p>
                  <p className="line-clamp-3 text-sm text-foreground/80">
                    {decision.body}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="font-mono text-xs text-muted-foreground">
            {featured.stack.join(" · ")}
          </p>
        </article>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {others.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="h-docencia"
        className="flex flex-col gap-7 border-t py-18"
      >
        <SectionHeading
          eyebrow="02 / docência"
          title="Ensino o que construo"
          id="h-docencia"
          action={
            <Link href="/docencia" className="text-[15px] font-semibold text-primary hover:underline">
              Ver disciplinas e método
            </Link>
          }
        />
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
          {teaching.pillars.map((pillar) => (
            <li
              key={pillar.title}
              className="flex flex-col gap-1.5 border-t-2 border-primary pt-4"
            >
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="text-[15px] text-foreground/80">{pillar.description}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl border border-amber-200 bg-amber-50 px-7 py-6">
          <div className="flex min-w-0 flex-1 basis-95 flex-col gap-1">
            <p className="font-mono text-xs tracking-widest text-amber-800 uppercase">
              {teaching.academy.eyebrow}
            </p>
            <p className="text-xl font-bold">{teaching.academy.title}</p>
            <p className="text-[15px] text-foreground/80">{teaching.academy.blurb}</p>
          </div>
          <a
            href={profile.links.academy}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "academy", size: "cta" })}
          >
            Conhecer o curso ↗
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </section>

      <section
        aria-labelledby="h-contato"
        className="flex flex-col items-start gap-5 border-t py-18"
      >
        <p className="font-mono text-[13px] text-muted-foreground">03 / contato</p>
        <h2
          id="h-contato"
          className="max-w-[24ch] text-3xl leading-tight font-bold tracking-tight"
        >
          Tem um projeto ou uma vaga de meio período?
        </h2>
        <Link href="/contato" className={buttonVariants({ size: "cta" })}>
          Falar comigo
        </Link>
      </section>
    </>
  )
}
