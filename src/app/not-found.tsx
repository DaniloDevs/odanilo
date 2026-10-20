import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = { title: "Página não encontrada" }

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-xl flex-col items-start justify-center gap-4 px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-foreground/80">
        O endereço não existe ou foi movido.
      </p>
      <Link href="/" className={buttonVariants({ size: "cta" })}>
        Voltar ao início
      </Link>
    </main>
  )
}
