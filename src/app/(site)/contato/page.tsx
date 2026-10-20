import type { Metadata } from "next"

import { CopyEmailButton } from "@/components/copy-email-button"
import { ExtLink } from "@/components/ext-link"
import { PageHeader } from "@/components/page-header"
import { buttonVariants } from "@/components/ui/button"
import { getContact, getProfile } from "@/content"
import { buildMailto } from "@/lib/mailto"

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Vaga de meio período ou contrato, ou um projeto para construir: fale por e-mail ou LinkedIn.",
}

export default async function ContactPage() {
  const [contact, profile] = await Promise.all([getContact(), getProfile()])

  return (
    <>
      <PageHeader
        eyebrow="05 / Contato"
        title={contact.title}
        lead={contact.lead}
      >
        <p className="flex w-fit items-center gap-2 rounded-lg bg-muted px-3 py-2 text-[13px] text-foreground/80">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-green-500"
          />
          {profile.availability}
        </p>
      </PageHeader>

      <section aria-labelledby="h-assunto" className="flex flex-col gap-5 pb-14">
        <h2 id="h-assunto" className="text-[22px] font-bold tracking-tight">
          Sobre o que você quer falar?
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {contact.inquiries.map((inquiry, index) => (
            <li
              key={inquiry.id}
              className="flex flex-col items-start gap-4 rounded-2xl border p-6"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-bold">{inquiry.label}</h3>
                <p className="text-[15px] text-foreground/80">{inquiry.description}</p>
              </div>
              <a
                href={buildMailto(profile.email, inquiry.subject, inquiry.body)}
                className={buttonVariants({
                  variant: index === 0 ? "default" : "outline",
                  size: "cta",
                })}
              >
                Escrever por e-mail
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="h-outros"
        className="flex flex-col gap-5 border-t pt-10 pb-8"
      >
        <h2 id="h-outros" className="text-[22px] font-bold tracking-tight">
          Prefere outro caminho?
        </h2>
        <p className="font-mono text-[15px] break-all">{profile.email}</p>
        <CopyEmailButton email={profile.email} />
        <div className="flex flex-wrap gap-5 pt-2 text-[15px]">
          <ExtLink href={profile.links.linkedin}>LinkedIn</ExtLink>
          <ExtLink href={profile.links.github}>GitHub</ExtLink>
        </div>
      </section>
    </>
  )
}
