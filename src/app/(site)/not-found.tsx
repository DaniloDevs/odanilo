import Link from "next/link"

import { PageHeader } from "@/components/page-header"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title="Não encontrei essa página"
      lead="O endereço não existe ou foi movido. Use o menu ou volte para os cases."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/cases" className={buttonVariants({ size: "cta" })}>
          Ver cases
        </Link>
        <Link
          href="/"
          className={buttonVariants({ variant: "outline", size: "cta" })}
        >
          Início
        </Link>
      </div>
    </PageHeader>
  )
}
