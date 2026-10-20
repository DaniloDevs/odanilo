"use client"

import { CheckIcon, CopyIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

type CopyState = "idle" | "copied" | "failed"

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setState("copied")
      timer.current = setTimeout(() => setState("idle"), 2000)
    } catch {
      // Sem HTTPS ou com permissão negada a API não existe ou rejeita.
      setState("failed")
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button type="button" variant="outline" size="cta" onClick={copy}>
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
        {state === "copied" ? "Copiado" : "Copiar e-mail"}
      </Button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {state === "copied" ? "E-mail copiado para a área de transferência." : null}
        {state === "failed" ? (
          <>
            Não consegui copiar automaticamente. Seu e-mail:{" "}
            <span className="font-mono select-all">{email}</span>
          </>
        ) : null}
      </p>
    </div>
  )
}
