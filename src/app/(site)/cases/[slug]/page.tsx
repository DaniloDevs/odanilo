import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { CaseSections } from "@/components/case-sections"
import { ExtLink } from "@/components/ext-link"
import { Skeleton } from "@/components/ui/skeleton"
import { getCase, getCases, getNextCase } from "@/content"

export async function generateStaticParams() {
  const cases = await getCases()
  return cases.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/cases/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const item = await getCase(slug)
  if (!item) return { title: "Página não encontrada" }
  return { title: item.title, description: item.summary }
}

export default function CasePage({ params }: PageProps<"/cases/[slug]">) {
  return (
    <Suspense fallback={<CaseSkeleton />}>
      <CaseContent params={params} />
    </Suspense>
  )
}

function CaseSkeleton() {
  return (
    <div className="flex flex-col gap-4 pt-16" aria-hidden="true">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="h-24 w-full" />
    </div>
  )
}

async function CaseContent({
  params,
}: Pick<PageProps<"/cases/[slug]">, "params">) {
  const { slug } = await params
  const [item, next] = await Promise.all([getCase(slug), getNextCase(slug)])
  if (!item) notFound()

  return (
    <article>
      <header className="flex flex-col gap-4.5 border-b pt-14 pb-12">
        <Link
          href="/cases"
          className="w-fit text-sm text-muted-foreground hover:text-foreground"
        >
          ← Todos os cases
        </Link>
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Case · {item.status.label}
        </p>
        <h1 className="text-[clamp(2.2rem,4.4vw,3.2rem)] leading-[1.1] font-extrabold tracking-tight">
          {item.title}
        </h1>
        <p className="max-w-[60ch] text-lg text-foreground/80">{item.summary}</p>
        <dl className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-6 gap-y-3 rounded-xl bg-muted p-5 font-mono text-[13px]">
          {item.meta.map((row) => (
            <div key={row.label}>
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="mt-0.5">{row.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-muted-foreground">stack</dt>
            <dd className="mt-0.5">{item.stack.join(" · ")}</dd>
          </div>
        </dl>
        {item.links?.length ? (
          <div className="flex flex-wrap gap-4 text-sm">
            {item.links.map((link) => (
              <ExtLink key={link.href} href={link.href}>
                {link.label}
              </ExtLink>
            ))}
          </div>
        ) : null}
      </header>

      <div className="pt-14 pb-6">
        <CaseSections sections={item.sections} />
      </div>

      {next && next.slug !== item.slug ? (
        <Link
          href={`/cases/${next.slug}`}
          className="mt-10 flex flex-col gap-1 border-t pt-7"
        >
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Próximo case
          </span>
          <span className="text-2xl font-bold text-primary">{next.title}</span>
        </Link>
      ) : null}
    </article>
  )
}
