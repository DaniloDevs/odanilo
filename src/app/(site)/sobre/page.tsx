import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Timeline } from "@/components/timeline"
import { getAbout, getProfile } from "@/content"

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Desenvolvedor fullstack e professor técnico de TI: stack, trajetória e método.",
}

export default async function AboutPage() {
  const [about, profile] = await Promise.all([getAbout(), getProfile()])

  return (
    <>
      <section className="flex flex-wrap items-start gap-x-14 gap-y-8 pt-16 pb-20 md:pt-22">
        <Image
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          width={408}
          height={612}
          sizes="280px"
          preload
          className="h-90 w-70 flex-none rounded-3xl bg-muted object-cover object-top"
        />
        <div className="flex min-w-0 flex-1 basis-120 flex-col gap-4.5">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            04 / Sobre · {profile.city}
          </p>
          <h1 className="text-[clamp(2.2rem,4.4vw,3rem)] leading-[1.15] font-extrabold tracking-tight">
            {profile.name}
          </h1>
          {about.intro.map((paragraph) => (
            <p key={paragraph} className="text-foreground/80">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="h-stack"
        className="flex flex-col gap-7 rounded-2xl bg-muted px-8 py-10"
      >
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Stack
          </p>
          <h2 id="h-stack" className="text-3xl leading-tight font-bold tracking-tight">
            Com o que trabalho
          </h2>
        </div>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {about.stack.map((group) => (
            <div key={group.title} className="flex flex-col gap-2.5 rounded-xl bg-background p-5.5">
              <dt className="text-[15px] font-semibold">{group.title}</dt>
              <dd className="text-sm leading-7 text-foreground/80">{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="h-trajetoria" className="flex flex-col gap-6 pt-20">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Trajetória
          </p>
          <h2
            id="h-trajetoria"
            className="text-3xl leading-tight font-bold tracking-tight"
          >
            Como cheguei até aqui
          </h2>
        </div>
        <Timeline items={about.timeline} />
      </section>

      <section className="flex flex-wrap gap-5 pt-20 pb-8">
        <Link
          href="/cases"
          className="flex min-w-0 flex-1 basis-80 flex-col gap-1.5 rounded-2xl border p-6.5 outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Desenvolvimento
          </span>
          <span className="text-xl font-bold">Ver cases e projetos</span>
        </Link>
        <Link
          href="/docencia"
          className="flex min-w-0 flex-1 basis-80 flex-col gap-1.5 rounded-2xl border p-6.5 outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Ensino
          </span>
          <span className="text-xl font-bold">Ver disciplinas e método</span>
        </Link>
      </section>
    </>
  )
}
