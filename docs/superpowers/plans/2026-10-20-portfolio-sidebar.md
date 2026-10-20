# Portfólio com sidebar — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portar o portfólio da V2 do artifact para o Next.js com sidebar e cinco destinos (Início, Cases, Docência, Sobre, Contato), com conteúdo em dados tipados atrás de funções `async`.

**Architecture:** Um root layout único (`app/layout.tsx`) e um route group `(site)` que carrega o shell (`SidebarProvider` + `AppSidebar` + `SidebarInset`). As páginas são Server Components e leem o conteúdo só de `src/content/index.ts`; o único Client Component de conteúdo é o botão de copiar e-mail, além da navegação ativa da sidebar.

**Tech Stack:** Next.js 16.4.2 (App Router, `cacheComponents` + `partialPrefetching` já ligados), React 19.3, Tailwind 4, shadcn `base-nova` sobre Base UI, lucide-react ~1.59, pnpm.

**Spec:** `docs/superpowers/specs/2026-10-20-portfolio-sidebar-design.md`

## Global Constraints

- **Sem testes automatizados.** Não criar runner, arquivos de teste nem dependência de teste. Verificação de cada tarefa: `pnpm lint`, `pnpm exec next typegen && pnpm exec tsc --noEmit` e, ao fim, `pnpm build`.
- Tipos, funções, variáveis e arquivos em **inglês**. Conteúdo exibido e URLs em **pt-BR** (`/cases`, `/docencia`, `/sobre`, `/contato`).
- Páginas e componentes importam conteúdo **somente** de `@/content` (nunca de `@/content/data/*`).
- Todas as funções de `@/content` são `async`.
- Tema **somente claro**. Sem modo escuro.
- Cores só por tokens do `globals.css` (`primary`, `sidebar*`, `academy*`, `muted*`). Exceção permitida: o bloco âmbar da Techs Academy (`amber-*`) e o ponto verde de disponibilidade.
- Fontes: Inter (texto) e Geist Mono (rótulos e chips). Alvos de toque ≥ 44 px nos botões e itens de menu principais.
- **Cache Components está ligado**: `params` só é lido dentro de `<Suspense>`; o componente que chama `usePathname` fica dentro de `<Suspense>`; não usar `export const dynamic`, `revalidate` nem `dynamicParams` (removidos nesse modo).
- shadcn com Base UI: links em itens de menu usam `render={<Link href=... />}` (não `asChild`). O `cn` vem de `@/lib/utils`.
- Links externos: `target="_blank"` + `rel="noopener noreferrer"`. Projeto privado não renderiza link de código.
- Os placeholders tracejados do artifact ("[ slide de aula ]", "[ tela do blueprint ]" etc.) **não** são portados. O texto de preenchimento do case Avaliação Pedagógica (`[Como a avaliação era feita antes...]`) **não** é portado.
- Este repositório tem o `AGENTS.md` avisando que o Next tem breaking changes: ao duvidar de uma API, ler `node_modules/next/dist/docs/` antes de escrever.
- Commits na branch `dev`, mensagens em português no padrão `feat:`/`chore:`, terminando com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

---

## Estrutura de arquivos

```
public/danilo.png                          foto de perfil (408×612)
src/app/globals.css                        MODIFICAR: tokens, fontes
src/app/layout.tsx                         MODIFICAR: Inter, pt-BR, metadata
src/app/not-found.tsx                      CRIAR: 404 sem shell
src/app/(site)/layout.tsx                  CRIAR: shell
src/app/(site)/not-found.tsx               CRIAR: 404 com shell
src/app/(site)/page.tsx                    CRIAR: Início
src/app/(site)/cases/page.tsx              CRIAR: índice
src/app/(site)/cases/[slug]/page.tsx       CRIAR: um case
src/app/(site)/docencia/page.tsx           CRIAR
src/app/(site)/sobre/page.tsx              CRIAR
src/app/(site)/contato/page.tsx            CRIAR
src/app/page.tsx                           REMOVER (template)
src/app/dashboard/page.tsx                 REMOVER (referência do scaffold)
src/components/ui/button.tsx               MODIFICAR: variant academy, size cta
src/components/app-sidebar.tsx             REESCREVER
src/components/sidebar-nav.tsx             CRIAR (client)
src/components/site-header.tsx             CRIAR
src/components/page-header.tsx             CRIAR
src/components/section-heading.tsx         CRIAR
src/components/stack-chips.tsx             CRIAR
src/components/ext-link.tsx                CRIAR
src/components/timeline.tsx                CRIAR
src/components/case-card.tsx               CRIAR
src/components/project-row.tsx             CRIAR
src/components/case-sections.tsx           CRIAR
src/components/copy-email-button.tsx       CRIAR (client)
src/lib/mailto.ts                          CRIAR
src/content/types.ts                       CRIAR
src/content/index.ts                       CRIAR (única API pública)
src/content/data/profile.ts                CRIAR
src/content/data/cases.ts                  CRIAR
src/content/data/projects.ts               CRIAR
src/content/data/teaching.ts               CRIAR
src/content/data/about.ts                  CRIAR
src/content/data/contact.ts                CRIAR
```

---

### Task 1: Fundação (tokens, fontes, layout raiz, foto, botões)

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/components/ui/button.tsx`
- Create: `src/app/not-found.tsx`
- Create: `public/danilo.png`

**Interfaces:**
- Produces: tokens CSS `--academy`, `--academy-foreground` (utilitários `bg-academy`, `text-academy-foreground`); `buttonVariants` com `variant: "academy"` e `size: "cta"` (altura 44 px); variável de fonte `--font-inter`; foto em `/danilo.png`.

- [ ] **Step 1: Copiar a foto de perfil**

A foto foi baixada do artifact para o scratchpad desta sessão. Se o arquivo não existir mais, peça o arquivo ao usuário.

```bash
cp "C:/Users/Admin/AppData/Local/Temp/claude/C--Users-Admin-code-odanilo/109ebed5-5b61-4d82-ae49-7bf099ce932f/scratchpad/artifact-files/ed40305c-584e-4a91-ab91-2d24dfb87538/a1b56558084d1abcd126e6d5b0d1e00e.png" public/danilo.png
file public/danilo.png
```

Esperado: `PNG image data, 408 x 612`.

- [ ] **Step 2: Corrigir o mapeamento de fontes em `globals.css`**

O arquivo atual tem `--font-sans: var(--font-sans);` (circular). Em `@theme inline`, trocar exatamente estas três linhas:

```css
  --font-sans: var(--font-sans);
  --font-mono: var(--font-geist-mono);
  --font-heading: var(--font-sans);
```

por:

```css
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
  --font-heading: var(--font-sans);
```

- [ ] **Step 3: Registrar as cores do Techs Academy em `@theme inline`**

Em `@theme inline`, logo após a linha `--color-sidebar: var(--sidebar);`, acrescentar:

```css
  --color-academy: var(--academy);
  --color-academy-foreground: var(--academy-foreground);
```

- [ ] **Step 4: Substituir os valores do bloco `:root`**

Substituir o bloco `:root { ... }` inteiro (não mexer em `.dark`) por:

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.546 0.245 262.881);
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.439 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.546 0.245 262.881);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.625rem;
  --academy: oklch(0.769 0.188 70.08);
  --academy-foreground: oklch(0.13 0.028 261.692);
  --sidebar: oklch(0.13 0.028 261.692);
  --sidebar-foreground: oklch(0.87 0 0);
  --sidebar-primary: oklch(0.546 0.245 262.881);
  --sidebar-primary-foreground: oklch(1 0 0);
  --sidebar-accent: oklch(0.21 0.034 264.665);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.278 0.033 256.848);
  --sidebar-ring: oklch(0.546 0.245 262.881);
}
```

Equivalências: `--primary` é `#155DFC`, `--sidebar` é `#030712`, `--academy` é `#FE9A00`, `--muted-foreground` é `#525252`.

- [ ] **Step 5: Reescrever `src/app/layout.tsx`**

```tsx
import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"
import "./globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: { default: "Danilo Romão", template: "%s · Danilo Romão" },
  description:
    "Desenvolvedor fullstack e professor técnico de TI. Cases, projetos, docência e contato.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 6: Adicionar `academy` e `cta` ao botão**

Em `src/components/ui/button.tsx`, trocar:

```tsx
        link: "text-primary underline-offset-4 hover:underline",
      },
```

por:

```tsx
        link: "text-primary underline-offset-4 hover:underline",
        academy: "bg-academy text-academy-foreground hover:bg-academy/90",
      },
```

e trocar:

```tsx
        "icon-lg": "size-9",
      },
```

por:

```tsx
        "icon-lg": "size-9",
        cta: "h-11 gap-2 px-5 text-sm font-semibold",
      },
```

- [ ] **Step 7: Criar `src/app/not-found.tsx`** (404 de URL sem rota; fica fora do shell)

```tsx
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
```

- [ ] **Step 8: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros. (`src/app/page.tsx` e `dashboard` ainda existem e continuam compilando.)

- [ ] **Step 9: Commit**

```bash
git add public/danilo.png src/app/globals.css src/app/layout.tsx src/app/not-found.tsx src/components/ui/button.tsx docs/
git commit -m "feat: tokens do portfólio, fontes Inter/Geist Mono e 404 raiz" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Camada de conteúdo (tipos, dados e API `async`)

**Files:**
- Create: `src/content/types.ts`
- Create: `src/content/data/profile.ts`, `cases.ts`, `projects.ts`, `teaching.ts`, `about.ts`, `contact.ts`
- Create: `src/content/index.ts`

**Interfaces:**
- Produces (tudo exportado de `@/content`): tipos `Profile`, `Case`, `CaseSection`, `FlowStep`, `OtherProject`, `Study`, `Teaching`, `About`, `Contact`, `Inquiry`, `Milestone`, `ExternalLink` e as funções:
  - `getProfile(): Promise<Profile>`
  - `getCases(): Promise<Case[]>`
  - `getCase(slug: string): Promise<Case | null>`
  - `getNextCase(slug: string): Promise<Case | null>`
  - `getOtherProjects(): Promise<OtherProject[]>`
  - `getStudies(): Promise<Study[]>`
  - `getTeaching(): Promise<Teaching>`
  - `getAbout(): Promise<About>`
  - `getContact(): Promise<Contact>`

- [ ] **Step 1: Criar `src/content/types.ts`**

```ts
export type ExternalLink = { label: string; href: string }

export type Milestone = { period: string; title: string; description: string }

export type Profile = {
  name: string
  role: string
  city: string
  availability: string
  photo: string
  email: string
  highlights: string[]
  links: {
    linkedin: string
    github: string
    academy: string
    academyCourse: string
  }
}

export type FlowStep = {
  kicker?: string
  title: string
  description?: string
  tone?: "accent" | "dark"
  /** Rótulo da seta que chega a este passo. */
  via?: string
}

export type CaseSection =
  | { type: "text"; title: string; kicker?: string; body: string[] }
  | {
      type: "flow"
      title: string
      kicker?: string
      steps: FlowStep[]
      facts?: { label: string; value: string }[]
    }
  | {
      type: "decisions"
      title: string
      kicker?: string
      items: { title: string; body: string }[]
    }
  | { type: "list"; title: string; kicker?: string; items: string[] }

export type Case = {
  slug: string
  title: string
  tagline: string
  summary: string
  status: { label: string; tone: "production" | "development" | "internal" }
  featured?: boolean
  stack: string[]
  meta: { label: string; value: string }[]
  links?: ExternalLink[]
  sections: CaseSection[]
}

export type OtherProject = {
  name: string
  tag: string
  highlight?: boolean
  summary: string
  stack: string[]
  links: ExternalLink[]
}

export type Study = { name: string; summary: string; href: string }

export type Teaching = {
  lead: string
  positions: Milestone[]
  subjects: { level: string; title: string; description: string }[]
  pillars: { title: string; description: string }[]
  method: {
    title: string
    lead: string
    steps: { label: string; text: string; emphasis?: boolean }[]
  }
  academy: {
    eyebrow: string
    title: string
    lead: string
    blurb: string
    cycles: { label: string; title: string }[]
    opening: string
  }
  talks: { year: string; title: string; description: string }[]
}

export type About = {
  intro: string[]
  stack: { title: string; items: string }[]
  timeline: Milestone[]
}

export type Inquiry = {
  id: "job" | "project"
  label: string
  description: string
  subject: string
  body: string
}

export type Contact = {
  title: string
  lead: string
  inquiries: Inquiry[]
}
```

- [ ] **Step 2: Criar `src/content/data/profile.ts`**

```ts
import type { Profile } from "../types"

export const profile: Profile = {
  name: "Danilo Romão",
  role: "Desenvolvedor fullstack e professor de TI",
  city: "Rio de Janeiro",
  availability: "Disponível: meio período ou contrato",
  photo: "/danilo.png",
  email: "daniloromao.sw@gmail.com",
  highlights: [
    "Node.js",
    "TypeScript",
    "Fastify",
    "Next.js",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "Turborepo",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/daniloromaoferreira/",
    github: "https://github.com/DaniloDevs",
    academy: "https://hotmart.com/pt-br/club/techs-academy",
    academyCourse: "https://hotmart.com/pt-br/club/techs-academy/products/8488982",
  },
}
```

- [ ] **Step 3: Criar `src/content/data/cases.ts`**

```ts
import type { Case } from "../types"

export const cases: Case[] = [
  {
    slug: "bluedraft",
    title: "BlueDraft",
    tagline:
      "Planejamento de disciplinas multi-professor, com propagação controlada de mudanças.",
    summary:
      "App multi-professor para planejar disciplinas e executá-las por turma, com propagação controlada de mudanças e registros ministrados imutáveis.",
    status: { label: "Em desenvolvimento · privado", tone: "development" },
    featured: true,
    stack: ["Next.js", "Fastify", "tRPC", "Prisma", "Turborepo"],
    meta: [
      { label: "papel", value: "Autor e desenvolvedor" },
      { label: "repositório", value: "Privado" },
    ],
    sections: [
      {
        type: "text",
        kicker: "O problema",
        title: "Um plano, várias turmas, nenhum histórico confiável",
        body: [
          "Um professor reaproveita o mesmo plano de ensino em várias turmas e vários semestres. Se o plano é um documento único, editar uma aula hoje reescreve o que já foi dado ontem, e o registro do que de fato foi ministrado deixa de ser confiável.",
        ],
      },
      {
        type: "flow",
        kicker: "O modelo",
        title: "Do plano-modelo ao registro imutável",
        steps: [
          {
            kicker: "BLUEPRINT",
            title: "Plano-modelo",
            description: "Disciplina → ciclos → aulas",
            tone: "accent",
          },
          {
            kicker: "VIGÊNCIA",
            title: "Uma por turma",
            description: "Turma A, Turma B… cada uma com a sua cópia em execução",
            via: "diff revisado",
          },
          {
            kicker: "REGISTRO MINISTRADO",
            title: "Imutável",
            description: "Correção vira registro novo",
            tone: "dark",
          },
        ],
      },
      {
        type: "decisions",
        title: "Quatro escolhas que sustentam o sistema",
        kicker: "Decisões",
        items: [
          {
            title: "Blueprint separado da execução",
            body: "O planejamento é um blueprint; cada turma recebe uma vigência, a cópia em execução. Mudar o blueprint nunca altera uma vigência por baixo dos panos.",
          },
          {
            title: "Sync Engine com diff revisado",
            body: "Quando o blueprint muda, as vigências só recebem a mudança por um diff que o professor revisa e aprova. Propagação explícita, nunca automática.",
          },
          {
            title: "Registros ministrados imutáveis",
            body: "O que já foi ministrado vira registro imutável. Correções entram como novos registros, preservando o histórico.",
          },
          {
            title: "Monorepo com contratos tipados",
            body: "Turborepo, API em Fastify com tRPC e front em Next.js. Os tipos atravessam as camadas, e o trabalho segue specs e planos numerados por fase.",
          },
        ],
      },
      {
        type: "list",
        kicker: "Trade-offs",
        title: "O que custou",
        items: [
          "A revisão do diff adiciona um passo ao fluxo do professor, em troca de nunca corromper o histórico.",
          "Manter blueprint e vigência separados duplica dados, mas isola o planejamento da execução.",
          "Imutabilidade exige modelar correções como eventos novos, o que complica o modelo de dados.",
        ],
      },
      {
        type: "text",
        kicker: "Status",
        title: "Em desenvolvimento ativo",
        body: ["O repositório é privado; a intenção é abri-lo depois de documentado."],
      },
    ],
  },
  {
    slug: "xcupons",
    title: "XCupons",
    tagline:
      "Catálogo de ofertas que integra Mercado Livre e Shopee, com a Amazon em planejamento.",
    summary:
      "Catálogo de ofertas que nasceu acoplado ao Mercado Livre e foi redesenhado para ser agnóstico de origem. A Shopee já roda de ponta a ponta.",
    status: { label: "Em produção · com sócios", tone: "production" },
    stack: ["TypeScript", "PostgreSQL", "Docker", "Turborepo"],
    meta: [
      { label: "papel", value: "Autor e desenvolvedor, projeto com sócios" },
      {
        label: "marketplaces",
        value: "Mercado Livre · Shopee · Amazon (planejada)",
      },
    ],
    sections: [
      {
        type: "text",
        title: "O problema",
        body: [
          "O sistema foi construído inteiro em torno do Mercado Livre: produto, categoria e nicho carregavam a forma dele na estrutura de dados. Trazer Shopee e Amazon para ampliar o alcance de ofertas exigia separar o que é catálogo do que é marketplace.",
        ],
      },
      {
        type: "flow",
        title: "O novo modelo",
        steps: [
          {
            kicker: "ORIGENS",
            title: "Mercado Livre · Shopee",
            description: "Amazon · planejada",
          },
          {
            kicker: "PRODUTO CANÔNICO",
            title: "1 produto, N ofertas",
            description:
              "Preço e comissão vivem na oferta de cada origem, não no produto.",
            tone: "accent",
            via: "ingestão",
          },
          {
            kicker: "APROVAÇÃO",
            title: "Oferta × Nicho",
            description: "Independente do fluxo de entrada e saída",
            tone: "dark",
          },
        ],
      },
      {
        type: "decisions",
        title: "Decisões",
        items: [
          {
            title: "Marketplace só nas bordas",
            body: "Produto, categoria e nicho ficam genéricos. O marketplace só aparece na ingestão e na saída.",
          },
          {
            title: "Produto canônico com N ofertas",
            body: "O mesmo produto pode vir de várias origens. Preço e comissão variam por oferta, não por produto.",
          },
          {
            title: "Aprovação por oferta e nicho",
            body: "O pipeline de aprovação passou de Produto × Nicho para Oferta × Nicho, desacoplado da entrada e saída.",
          },
          {
            title: "Comissão opcional por origem",
            body: "Nem todo marketplace entrega comissão na coleta, então ela virou atributo opcional da origem.",
          },
          {
            title: "Migração in-place com reconciliação",
            body: "Em vez de dual-write, migração no lugar com script de reconciliação, porque unificar categorias de marketplaces diferentes exige curadoria manual.",
          },
        ],
      },
      {
        type: "list",
        title: "Trade-offs",
        items: [
          "A migração no lugar é mais simples de operar que dual-write, mas depende de curadoria manual das categorias antes de rodar.",
          "As regras de faixa de preço continuam só por nicho. Separar por marketplace fica para quando houver dado real mostrando que vale a pena.",
        ],
      },
      {
        type: "text",
        title: "Status",
        body: [
          "A Shopee roda em produção de ponta a ponta, ao lado do Mercado Livre. A integração com a Amazon ainda não começou.",
        ],
      },
    ],
  },
  {
    slug: "criativo-help-desk",
    title: "Criativo Help Desk",
    tagline: "Gestão de demandas do Loide Criativo: chamados, SLA e dashboard.",
    summary:
      "Sistema de gestão de demandas do Loide Criativo, no Instituto Loide Martha: chamados por tipo e prioridade, SLA, cronômetro por tarefa e permissões por papel.",
    status: { label: "Sistema interno · em dupla", tone: "internal" },
    stack: ["Next.js", "Fastify", "Prisma", "CASL", "React Query", "Turborepo"],
    meta: [
      { label: "papel", value: "Desenvolvedor fullstack, em dupla" },
      { label: "período", value: "jan 2025 — jul 2025" },
      { label: "repositório", value: "Privado" },
    ],
    sections: [
      {
        type: "text",
        title: "O problema",
        body: [
          "O Loide Criativo recebe demandas de naturezas muito diferentes, de uma crise urgente a um projeto de semanas. Era preciso centralizar tudo com tipo, prioridade e prazo, para saber o que está aberto, quem está cuidando e quanto tempo cada atendimento leva.",
        ],
      },
      {
        type: "flow",
        title: "O modelo da demanda",
        steps: [
          { title: "Aberto" },
          { title: "Pendente" },
          { title: "Aguardando" },
          { title: "Em atendimento" },
          { title: "Fechado", tone: "dark" },
        ],
        facts: [
          {
            label: "Tipos, com ID legível",
            value: "Crise · Incidente (INC) · Tarefa (TSK) · Rotina · Projeto (PRO)",
          },
          { label: "Prioridade", value: "5 níveis, de muito baixa a muito alta" },
          { label: "Prazo", value: "SLA por demanda" },
          { label: "Papéis", value: "Admin · Suporte · Professor · Convidado" },
        ],
      },
      {
        type: "decisions",
        title: "Decisões",
        items: [
          {
            title: "Permissões num pacote compartilhado",
            body: "As regras de acesso por papel ficam num pacote com CASL usado pela API e pelo front, então a mesma regra decide o que se pode fazer e o que aparece na tela.",
          },
          {
            title: "Organizações e convites",
            body: "Cada setor é uma organização com membros convidados, o que permite usar o sistema além de uma única equipe.",
          },
          {
            title: "ID legível por tipo",
            body: "Demandas ganham um código com o prefixo do tipo, para serem citadas em conversa sem ambiguidade.",
          },
          {
            title: "Monorepo com API e web separados",
            body: "Turborepo com API em Fastify, web em Next.js e pacotes de autenticação e ambiente compartilhados.",
          },
        ],
      },
      {
        type: "list",
        title: "Minha parte",
        items: [
          "Dashboard com cards de análise e gráficos das demandas.",
          "Tabela de tarefas com filtros, criação de tarefa e página individual de cada demanda.",
          "Cronômetro por tarefa, formatação de IDs por tipo e escolha de categoria.",
          "Rotas da API de tarefas e convites, e dados de exemplo com SLA e tipos variados.",
          "Dockerfile e ajustes finais para o deploy.",
        ],
      },
    ],
  },
  {
    slug: "avaliacao-pedagogica",
    title: "Avaliação Pedagógica",
    tagline:
      "Avaliação de coordenadores com campanhas e importação do sistema escolar.",
    summary:
      "Sistema de avaliação de coordenadores de uma instituição de ensino: cadastro, campanhas, avaliações e importação de dados do sistema de gestão escolar.",
    status: { label: "Em produção · privado", tone: "production" },
    stack: ["Next.js", "Prisma", "Supabase", "Zod", "TypeScript"],
    meta: [
      { label: "papel", value: "Desenvolvedor" },
      { label: "repositório", value: "Privado" },
    ],
    // Faltam o texto de "O problema" e as "Decisões" (a V1 do artifact ainda
    // tinha só rascunho). Adicionar as seções `text` e `decisions` quando houver conteúdo.
    sections: [
      {
        type: "flow",
        title: "O fluxo",
        steps: [
          {
            kicker: "1 · IMPORTAÇÃO",
            title: "Dados do sistema de gestão escolar",
          },
          { kicker: "2 · CADASTRO", title: "Coordenadores e avaliadores" },
          {
            kicker: "3 · CAMPANHA",
            title: "Período de avaliação aberto",
            tone: "accent",
          },
          {
            kicker: "4 · AVALIAÇÕES",
            title: "Respostas consolidadas",
            tone: "dark",
          },
        ],
      },
      {
        type: "text",
        title: "Status",
        body: [
          "Em produção. Por envolver dados de uma instituição, a instituição não é nomeada e as telas mostram só dados fictícios.",
        ],
      },
    ],
  },
]
```

- [ ] **Step 4: Criar `src/content/data/projects.ts`**

```ts
import type { OtherProject, Study } from "../types"

export const otherProjects: OtherProject[] = [
  {
    name: "Portfólio de Breno Sousa",
    tag: "cliente",
    highlight: true,
    summary:
      "Fotografia e audiovisual: navegação lateral, galerias por categoria e orçamento pelo WhatsApp.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "shadcn/ui"],
    links: [
      { label: "Site", href: "https://brdsousa.vercel.app" },
      { label: "Código", href: "https://github.com/DaniloDevs/brdsousa" },
    ],
  },
  {
    name: "iHelp",
    tag: "autoral · pausado",
    summary:
      "App que conecta quem tem um problema de tecnologia a técnicos; o Gemini interpreta o chamado para encaminhar.",
    stack: ["Expo", "React Native", "Fastify", "Prisma", "Gemini"],
    links: [
      { label: "App", href: "https://github.com/DaniloDevs/ihelp" },
      { label: "API", href: "https://github.com/DaniloDevs/ihelp_backend" },
    ],
  },
  {
    name: "Mythic Codex",
    tag: "autoral",
    summary:
      "API de fichas de RPG: personagens, inventário e rolagem de dados, com serviços por domínio.",
    stack: ["Fastify", "Prisma", "Vitest", "Biome"],
    links: [{ label: "Código", href: "https://github.com/DaniloDevs/mythic-codex" }],
  },
  {
    name: "Async Print API",
    tag: "autoral",
    summary:
      "Orquestrador de impressão assíncrona orientado a eventos, com filas BullMQ e métricas por fila.",
    stack: ["Fastify", "BullMQ", "Redis", "Prisma"],
    links: [],
  },
  {
    name: "Smart.IA",
    tag: "TCC · em equipe",
    summary:
      "Ferramenta que combina IAs para gerar conteúdo. Fiquei com a refatoração da API, o layout responsivo e o registro de erros.",
    stack: ["Next.js", "Gemini", "Sentry", "Tailwind"],
    links: [{ label: "Código", href: "https://github.com/idrispukke/smartia-tcc" }],
  },
]

export const studies: Study[] = [
  {
    name: "Gym Solid",
    summary: "SOLID, Repository e Factory, com 21 arquivos de teste.",
    href: "https://github.com/DaniloDevs/gym-solid",
  },
  {
    name: "SaaS Boilerplate",
    summary: "Organizações e permissões por papel com CASL.",
    href: "https://github.com/DaniloDevs/saas",
  },
  {
    name: "Code-Craft",
    summary: "Indicações e ranking com Redis.",
    href: "https://github.com/DaniloDevs/Code-Craft",
  },
  {
    name: "pass.in",
    summary: "Inscrição e check-in por QR Code.",
    href: "https://github.com/DaniloDevs/pass.in",
  },
]
```

- [ ] **Step 5: Criar `src/content/data/teaching.ts`**

```ts
import type { Teaching } from "../types"

export const teaching: Teaching = {
  lead: "Professor técnico de TI no Instituto Loide Martha e criador do Techs Academy. Se não consigo explicar uma decisão para a turma, ela ainda não está clara.",
  positions: [
    {
      period: "fev 2026 — hoje",
      title: "Professor Técnico em TI",
      description: "Curso técnico profissionalizante em Informática.",
    },
    {
      period: "mar 2025 — hoje",
      title: "Professor de Informática",
      description: "Computação para o Ensino Fundamental.",
    },
    {
      period: "ago 2024 — dez 2024",
      title: "Suporte Técnico e Desenvolvimento",
      description: "Suporte a sistemas escolares e interfaces internas.",
    },
  ],
  subjects: [
    {
      level: "Técnico · intermediário",
      title: "Análise e Desenvolvimento de Sistemas",
      description:
        "Modelagem, requisitos e desenvolvimento. Pensar a solução antes da primeira linha de código.",
    },
    {
      level: "Técnico · básico",
      title: "Sistemas de Computação e Aplicativos",
      description:
        "Hardware, software e sistemas operacionais, e como as aplicações usam essa base.",
    },
    {
      level: "Técnico · intermediário",
      title: "Documentação Técnica em TI",
      description:
        "Especificações, manuais e registros de sistemas que alguém consegue usar.",
    },
    {
      level: "Fundamental 1 · básico",
      title: "Informática Aplicada",
      description:
        "Primeiro contato com tecnologia: ferramentas digitais e lógica básica, na prática.",
    },
  ],
  pillars: [
    {
      title: "Aprender fazendo",
      description: "Ler sobre o assunto não conta como terminar a aula.",
    },
    {
      title: "Sintoma → causa raiz",
      description: "Observar, formular hipóteses, chegar à causa e registrar.",
    },
    {
      title: "Mercado real",
      description: "Exemplos de sistemas e rotinas de trabalho reais.",
    },
  ],
  method: {
    title: "O método em sala: ficha de investigação",
    lead: "Em grupo, a turma recebe um incidente e preenche uma ficha. O objetivo não é acertar de primeira, e sim deixar o raciocínio registrado.",
    steps: [
      { label: "1 · sintoma", text: "O que o usuário relata" },
      { label: "2 · hipóteses", text: "O que pode estar causando" },
      { label: "3 · testes", text: "Como confirmar ou descartar" },
      { label: "4 · causa raiz", text: "O que de fato aconteceu", emphasis: true },
    ],
  },
  academy: {
    eyebrow: "Techs Academy",
    title: "Cursos de informática para quem quer aprender fazendo.",
    lead: "Da estrutura de sistemas até a documentação técnica completa de um sistema, em quatro ciclos baseados na taxonomia de Bloom.",
    blurb:
      "Quatro ciclos baseados na taxonomia de Bloom, até a documentação técnica completa de um sistema.",
    cycles: [
      { label: "Ciclo 1", title: "Estrutura de sistemas" },
      { label: "Ciclo 2", title: "Processos de desenvolvimento" },
      { label: "Ciclo 3", title: "Requisitos e primeiros diagramas UML" },
      { label: "Ciclo 4", title: "UML avançada e entrega final" },
    ],
    opening: "Quem sou eu · Minha filosofia de ensino · Objetivo do curso",
  },
  talks: [
    {
      year: "2026",
      title: "Talk Loide: trajetória e mentalidade",
      description:
        "Para alunos do ensino médio: como comecei a programar cedo e cheguei a trabalhar com desenvolvimento e ensino de TI ao mesmo tempo.",
    },
  ],
}
```

- [ ] **Step 6: Criar `src/content/data/about.ts`**

```ts
import type { About } from "../types"

export const about: About = {
  intro: [
    "Sou desenvolvedor fullstack e professor técnico de TI. Trabalho com Node.js, TypeScript, React e Next.js, e leciono Análise e Desenvolvimento de Sistemas, Sistemas de Computação e Documentação Técnica no Instituto Loide Martha.",
    "O que une as duas atividades é o método: partir do sintoma, chegar à causa raiz, decidir com os trade-offs à vista e deixar tudo documentado. É como estruturo sistemas e é o que ensino em sala.",
    "Procuro uma vaga de desenvolvedor em meio período ou contrato. A docência segue em paralelo, e é parte do que levo para um time: explicar decisões com clareza e deixar o que construo fácil de manter.",
  ],
  stack: [
    {
      title: "Backend",
      items: "Node.js · TypeScript · Fastify · NestJS · Express · REST APIs · Zod",
    },
    { title: "Banco de dados", items: "PostgreSQL · Redis · Prisma ORM" },
    { title: "Frontend", items: "Next.js · React · Tailwind CSS · React Query" },
    {
      title: "DevOps",
      items: "Docker · docker-compose · GitHub Actions · pnpm · Turborepo",
    },
    {
      title: "Ferramentas",
      items: "Git · Biome · ESLint · Husky · Vitest · Swagger",
    },
  ],
  timeline: [
    {
      period: "2026",
      title: "Professor Técnico em TI · Instituto Loide Martha",
      description:
        "Passo a lecionar no curso técnico em Informática: Sistemas de Computação, Análise e Desenvolvimento de Sistemas e Documentação Técnica. No mesmo ano, a Talk Loide para o ensino médio.",
    },
    {
      period: "2025",
      title: "Professor de Informática · Instituto Loide Martha",
      description:
        "Computação para o Ensino Fundamental. Em paralelo, desenvolvo em dupla o Criativo Help Desk para o Loide Criativo.",
    },
    {
      period: "2024",
      title: "Suporte Técnico e Desenvolvimento · Instituto Loide Martha",
      description:
        "Suporte a sistemas escolares e desenvolvimento de interfaces internas. No mesmo ano, o iHelp e o TCC Smart.IA em equipe.",
    },
  ],
}
```

- [ ] **Step 7: Criar `src/content/data/contact.ts`**

```ts
import type { Contact } from "../types"

export const contact: Contact = {
  title: "Tem um projeto ou uma vaga de meio período?",
  lead: "Respondo por e-mail ou LinkedIn. Escolha o assunto e o e-mail já abre com um roteiro para você completar.",
  inquiries: [
    {
      id: "job",
      label: "Tenho uma vaga",
      description: "Meio período ou contrato, para desenvolvimento fullstack.",
      subject: "Vaga de desenvolvedor",
      body: [
        "Olá, Danilo!",
        "",
        "Empresa e vaga:",
        "Modelo (meio período ou contrato):",
        "Stack principal:",
        "Melhor forma de conversar (e-mail ou call):",
      ].join("\n"),
    },
    {
      id: "project",
      label: "Tenho um projeto",
      description: "Um sistema, site ou integração para construir ou evoluir.",
      subject: "Projeto",
      body: [
        "Olá, Danilo!",
        "",
        "O que precisa ser feito:",
        "Prazo desejado:",
        "Orçamento (se já tiver):",
        "Referências ou links:",
      ].join("\n"),
    },
  ],
}
```

- [ ] **Step 8: Criar `src/content/index.ts`** (única API pública)

```ts
import { about } from "./data/about"
import { cases } from "./data/cases"
import { contact } from "./data/contact"
import { otherProjects, studies } from "./data/projects"
import { profile } from "./data/profile"
import { teaching } from "./data/teaching"
import type {
  About,
  Case,
  Contact,
  OtherProject,
  Profile,
  Study,
  Teaching,
} from "./types"

export type * from "./types"

// Todas as funções são async para que a troca por um CMS não mude os chamadores.
// Ao migrar, cada função que fizer I/O deve usar a diretiva 'use cache'.

export async function getProfile(): Promise<Profile> {
  return profile
}

export async function getCases(): Promise<Case[]> {
  return cases
}

export async function getCase(slug: string): Promise<Case | null> {
  return cases.find((item) => item.slug === slug) ?? null
}

export async function getNextCase(slug: string): Promise<Case | null> {
  const index = cases.findIndex((item) => item.slug === slug)
  if (index === -1) return null
  return cases[(index + 1) % cases.length]
}

export async function getOtherProjects(): Promise<OtherProject[]> {
  return otherProjects
}

export async function getStudies(): Promise<Study[]> {
  return studies
}

export async function getTeaching(): Promise<Teaching> {
  return teaching
}

export async function getAbout(): Promise<About> {
  return about
}

export async function getContact(): Promise<Contact> {
  return contact
}
```

- [ ] **Step 9: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

- [ ] **Step 10: Commit**

```bash
git add src/content
git commit -m "feat: camada de conteúdo tipada com API async" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Shell com sidebar e componentes de página

**Files:**
- Create: `src/components/sidebar-nav.tsx`, `site-header.tsx`, `page-header.tsx`, `section-heading.tsx`, `stack-chips.tsx`, `ext-link.tsx`, `timeline.tsx`
- Rewrite: `src/components/app-sidebar.tsx`
- Create: `src/app/(site)/layout.tsx`, `src/app/(site)/not-found.tsx`, `src/app/(site)/page.tsx` (stub, substituído na Task 4)
- Delete: `src/app/page.tsx`, `src/app/dashboard/page.tsx`

**Interfaces:**
- Consumes: `getProfile`, `getCases` de `@/content`; `buttonVariants` (`academy`, `cta`).
- Produces:
  - `PageHeader({ eyebrow: string; title: string; lead?: string; children?: ReactNode })`
  - `SectionHeading({ eyebrow?: string; title: string; id?: string; action?: ReactNode })`
  - `StackChips({ items: string[] })`
  - `ExtLink({ href: string; className?: string; children: ReactNode })`
  - `Timeline({ items: Milestone[] })`
  - tipos `NavEntry`, `NavChild` e componentes `NavItems`, `SidebarNav` (em `sidebar-nav.tsx`)

- [ ] **Step 1: Criar `src/components/sidebar-nav.tsx`**

```tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"

export type NavChild = { href: string; label: string }
export type NavEntry = {
  href: string
  label: string
  number: string
  children?: NavChild[]
}

export function NavItems({
  items,
  pathname,
}: {
  items: NavEntry[]
  pathname: string | null
}) {
  const { setOpenMobile } = useSidebar()
  const closeMobile = () => setOpenMobile(false)

  return (
    <SidebarGroup>
      <SidebarMenu className="gap-1">
        {items.map((item) => {
          const active = pathname === item.href
          return (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                size="lg"
                isActive={active}
                aria-current={active ? "page" : undefined}
                className="gap-3 px-3 text-[15px] data-active:bg-sidebar-primary data-active:font-semibold data-active:text-sidebar-primary-foreground"
                render={<Link href={item.href} onClick={closeMobile} />}
              >
                <span className="font-mono text-xs opacity-70">{item.number}</span>
                <span>{item.label}</span>
              </SidebarMenuButton>
              {item.children?.length ? (
                <SidebarMenuSub>
                  {item.children.map((child) => {
                    const childActive = pathname === child.href
                    return (
                      <SidebarMenuSubItem key={child.href}>
                        <SidebarMenuSubButton
                          isActive={childActive}
                          aria-current={childActive ? "page" : undefined}
                          className="h-9"
                          render={<Link href={child.href} onClick={closeMobile} />}
                        >
                          <span>{child.label}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    )
                  })}
                </SidebarMenuSub>
              ) : null}
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export function SidebarNav({ items }: { items: NavEntry[] }) {
  const pathname = usePathname()
  return <NavItems items={items} pathname={pathname} />
}
```

- [ ] **Step 2: Reescrever `src/components/app-sidebar.tsx`**

```tsx
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

import { ExtLink } from "@/components/ext-link"
import { NavItems, SidebarNav, type NavEntry } from "@/components/sidebar-nav"
import { buttonVariants } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { getCases, getProfile } from "@/content"

export async function AppSidebar() {
  const [profile, cases] = await Promise.all([getProfile(), getCases()])

  const items: NavEntry[] = [
    { href: "/", label: "Início", number: "01" },
    {
      href: "/cases",
      label: "Cases",
      number: "02",
      children: cases.map((item) => ({
        href: `/cases/${item.slug}`,
        label: item.title,
      })),
    },
    { href: "/docencia", label: "Docência", number: "03" },
    { href: "/sobre", label: "Sobre", number: "04" },
    { href: "/contato", label: "Contato", number: "05" },
  ]

  return (
    <Sidebar>
      <SidebarHeader className="gap-4 p-6">
        <Link
          href="/"
          className="flex flex-col gap-4 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <Image
            src={profile.photo}
            alt={`Foto de ${profile.name}`}
            width={408}
            height={612}
            className="size-22 rounded-full bg-sidebar-accent object-cover object-top"
          />
          <span className="flex flex-col gap-1">
            <span className="text-xl font-bold tracking-tight text-sidebar-accent-foreground">
              {profile.name}
            </span>
            <span className="text-sm leading-snug">{profile.role}</span>
            <span className="font-mono text-xs opacity-70">{profile.city}</span>
          </span>
        </Link>
        <p className="flex items-center gap-2 rounded-lg bg-sidebar-accent px-3 py-2 text-[13px]">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-green-500"
          />
          {profile.availability}
        </p>
      </SidebarHeader>

      <SidebarContent>
        <Suspense fallback={<NavItems items={items} pathname={null} />}>
          <SidebarNav items={items} />
        </Suspense>
      </SidebarContent>

      <SidebarFooter className="gap-3 border-t border-sidebar-border p-6">
        <a
          href={`mailto:${profile.email}`}
          className="text-sm break-all text-blue-300 hover:underline"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-4 text-sm">
          <ExtLink href={profile.links.linkedin} className="text-sidebar-foreground">
            LinkedIn
          </ExtLink>
          <ExtLink href={profile.links.github} className="text-sidebar-foreground">
            GitHub
          </ExtLink>
        </div>
        <a
          href={profile.links.academy}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "academy", size: "cta" })}
        >
          Techs Academy ↗
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </SidebarFooter>
    </Sidebar>
  )
}
```

- [ ] **Step 3: Criar `src/components/ext-link.tsx`**

```tsx
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function ExtLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("font-semibold text-primary underline-offset-4 hover:underline", className)}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
```

- [ ] **Step 4: Criar `src/components/site-header.tsx`** (barra com o botão do menu, só no celular)

```tsx
import Link from "next/link"

import { SidebarTrigger } from "@/components/ui/sidebar"

export function SiteHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
      <SidebarTrigger className="-ml-1" />
      <Link href="/" className="font-mono text-sm font-medium">
        danilo.romão
      </Link>
    </header>
  )
}
```

- [ ] **Step 5: Criar `src/components/page-header.tsx`**

```tsx
import type { ReactNode } from "react"

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-4 pt-16 pb-12 md:pt-22">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <h1 className="max-w-[22ch] text-[clamp(2rem,4vw,2.8rem)] leading-[1.15] font-extrabold tracking-tight text-balance">
        {title}
      </h1>
      {lead ? (
        <p className="max-w-[60ch] text-lg text-foreground/80">{lead}</p>
      ) : null}
      {children}
    </header>
  )
}
```

- [ ] **Step 6: Criar `src/components/section-heading.tsx`**

```tsx
import type { ReactNode } from "react"

export function SectionHeading({
  eyebrow,
  title,
  id,
  action,
}: {
  eyebrow?: string
  title: string
  id?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex flex-col gap-1.5">
        {eyebrow ? (
          <p className="font-mono text-[13px] text-muted-foreground">{eyebrow}</p>
        ) : null}
        <h2 id={id} className="text-3xl leading-tight font-bold tracking-tight">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
```

- [ ] **Step 7: Criar `src/components/stack-chips.tsx`**

```tsx
export function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 font-mono text-[13px]">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-primary/10 px-2.5 py-1 text-primary">
          {item}
        </li>
      ))}
    </ul>
  )
}
```

- [ ] **Step 8: Criar `src/components/timeline.tsx`**

```tsx
import type { Milestone } from "@/content"

export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="flex flex-col border-b">
      {items.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="flex flex-wrap gap-x-7 gap-y-1 border-t py-5"
        >
          <p className="basis-44 font-mono text-[13px] text-muted-foreground">
            {item.period}
          </p>
          <div className="min-w-0 flex-1 basis-80">
            <p className="text-[17px] font-semibold">{item.title}</p>
            <p className="text-[15px] text-foreground/80">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
```

- [ ] **Step 9: Criar `src/app/(site)/layout.tsx`**

```tsx
import type { CSSProperties } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "18rem" } as CSSProperties}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <AppSidebar />
      <SidebarInset id="conteudo" tabIndex={-1}>
        <SiteHeader />
        <div className="mx-auto w-full max-w-240 px-[clamp(1.25rem,5vw,4rem)] pb-24">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

- [ ] **Step 10: Criar `src/app/(site)/not-found.tsx`** (404 de `notFound()`, com a sidebar)

```tsx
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
```

- [ ] **Step 11: Criar `src/app/(site)/page.tsx`** (stub; a Task 4 o substitui)

```tsx
import { PageHeader } from "@/components/page-header"

export default function HomePage() {
  return <PageHeader eyebrow="Início" title="Danilo Romão" />
}
```

- [ ] **Step 12: Remover o template do scaffold**

```bash
git rm src/app/page.tsx src/app/dashboard/page.tsx
```

- [ ] **Step 13: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

Run: `pnpm build`
Expected: build conclui; a rota `/` aparece como estática/parcial e não há erro de "uncached data" nem de `usePathname` fora de `Suspense`.

- [ ] **Step 14: Commit**

```bash
git add src/app src/components
git commit -m "feat: shell com sidebar, navegação ativa e componentes de página" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Início

**Files:**
- Modify: `src/app/(site)/page.tsx` (substitui o stub)
- Create: `src/components/case-card.tsx`

**Interfaces:**
- Consumes: `getProfile`, `getCases`, `getTeaching`; `PageHeader` não é usado aqui; `SectionHeading`, `StackChips`, `ExtLink`.
- Produces: `CaseCard({ item: Case })` (também usado na Task 5).

- [ ] **Step 1: Criar `src/components/case-card.tsx`**

```tsx
import Link from "next/link"

import type { Case } from "@/content"
import { cn } from "@/lib/utils"

const statusTone: Record<Case["status"]["tone"], string> = {
  production: "text-green-700",
  development: "text-primary",
  internal: "text-muted-foreground",
}

export function CaseCard({ item }: { item: Case }) {
  return (
    <Link
      href={`/cases/${item.slug}`}
      className="flex flex-col gap-2.5 rounded-xl border p-6 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span
        className={cn(
          "font-mono text-xs tracking-wide uppercase",
          statusTone[item.status.tone]
        )}
      >
        {item.status.label}
      </span>
      <span className="text-xl font-bold tracking-tight">{item.title}</span>
      <span className="text-sm text-foreground/80">{item.tagline}</span>
      <span className="mt-auto pt-1.5 font-mono text-xs text-muted-foreground">
        {item.stack.slice(0, 4).join(" · ")}
      </span>
    </Link>
  )
}
```

- [ ] **Step 2: Reescrever `src/app/(site)/page.tsx`**

```tsx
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
```

- [ ] **Step 3: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

- [ ] **Step 4: Commit**

```bash
git add src/app src/components
git commit -m "feat: página inicial com hero, case principal, docência e chamada de contato" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Cases (índice e página de cada case)

**Files:**
- Create: `src/components/project-row.tsx`, `src/components/case-sections.tsx`
- Create: `src/app/(site)/cases/page.tsx`
- Create: `src/app/(site)/cases/[slug]/page.tsx`

**Interfaces:**
- Consumes: `getCases`, `getCase`, `getNextCase`, `getOtherProjects`, `getStudies`; `CaseCard`, `PageHeader`, `ExtLink`, `StackChips`; tipos `Case`, `CaseSection`, `OtherProject`.
- Produces: `ProjectRow({ item: OtherProject })`, `CaseSections({ sections: CaseSection[] })`.

- [ ] **Step 1: Criar `src/components/project-row.tsx`**

```tsx
import { ExtLink } from "@/components/ext-link"
import type { OtherProject } from "@/content"
import { cn } from "@/lib/utils"

export function ProjectRow({ item }: { item: OtherProject }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 border-b py-5">
      <div className="flex min-w-0 flex-1 basis-90 flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h3 className="text-lg font-bold">{item.name}</h3>
          <span
            className={cn(
              "font-mono text-xs",
              item.highlight ? "text-amber-800" : "text-muted-foreground"
            )}
          >
            {item.tag}
          </span>
        </div>
        <p className="text-[15px] text-foreground/80">{item.summary}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {item.stack.join(" · ")}
        </p>
      </div>
      {item.links.length ? (
        <div className="flex items-center gap-4 text-sm">
          {item.links.map((link) => (
            <ExtLink key={link.href} href={link.href}>
              {link.label}
            </ExtLink>
          ))}
        </div>
      ) : null}
    </div>
  )
}
```

- [ ] **Step 2: Criar `src/components/case-sections.tsx`**

```tsx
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
```

- [ ] **Step 3: Criar `src/app/(site)/cases/page.tsx`**

```tsx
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
```

- [ ] **Step 4: Criar `src/app/(site)/cases/[slug]/page.tsx`**

O `params` é lido só dentro de `<Suspense>` (exigência do Cache Components); `generateStaticParams` lista os 4 slugs.

```tsx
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
  if (!item) return {}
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
```

- [ ] **Step 5: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

Run: `pnpm build`
Expected: build conclui e a tabela de rotas lista `/cases/[slug]` com `/cases/bluedraft`, `/cases/xcupons`, `/cases/criativo-help-desk` e `/cases/avaliacao-pedagogica`.

**Se o build acusar erro sobre "metadata"/"runtime data in generateMetadata":** seguir a documentação (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md`, seção "With Cache Components"): acrescentar à `CasePage` o marcador dinâmico, sem `await connection()` na página:

```tsx
import { connection } from "next/server"

async function Connection() {
  await connection()
  return null
}

function DynamicMarker() {
  return (
    <Suspense>
      <Connection />
    </Suspense>
  )
}
```

e renderizar `<DynamicMarker />` ao lado de `<Suspense fallback={<CaseSkeleton />}>…</Suspense>` dentro de um fragmento em `CasePage`. Rodar o build de novo.

- [ ] **Step 6: Commit**

```bash
git add src/app src/components
git commit -m "feat: índice de cases e página de cada case" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Docência

**Files:**
- Create: `src/app/(site)/docencia/page.tsx`

**Interfaces:**
- Consumes: `getTeaching`, `getProfile`; `PageHeader`, `SectionHeading` (não obrigatório), `Timeline`, `buttonVariants`.

- [ ] **Step 1: Criar `src/app/(site)/docencia/page.tsx`**

```tsx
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
```

- [ ] **Step 2: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

- [ ] **Step 3: Commit**

```bash
git add src/app
git commit -m "feat: página de docência" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Sobre

**Files:**
- Create: `src/app/(site)/sobre/page.tsx`

**Interfaces:**
- Consumes: `getAbout`, `getProfile`; `Timeline`.

- [ ] **Step 1: Criar `src/app/(site)/sobre/page.tsx`**

```tsx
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
```

- [ ] **Step 2: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

- [ ] **Step 3: Commit**

```bash
git add src/app
git commit -m "feat: página sobre com stack e trajetória" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Contato (mailto pré-preenchido e botão de copiar)

**Files:**
- Create: `src/lib/mailto.ts`
- Create: `src/components/copy-email-button.tsx`
- Create: `src/app/(site)/contato/page.tsx`

**Interfaces:**
- Consumes: `getContact`, `getProfile`; `PageHeader`, `ExtLink`, `buttonVariants`, `Button`.
- Produces: `buildMailto(email: string, subject: string, body: string): string`; `CopyEmailButton({ email: string })`.

- [ ] **Step 1: Criar `src/lib/mailto.ts`**

```ts
export function buildMailto(email: string, subject: string, body: string) {
  // O padrão do mailto pede quebras de linha CRLF.
  const crlfBody = body.replace(/\r?\n/g, "\r\n")
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlfBody)}`
}
```

- [ ] **Step 2: Criar `src/components/copy-email-button.tsx`**

```tsx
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
```

- [ ] **Step 3: Criar `src/app/(site)/contato/page.tsx`**

```tsx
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
```

- [ ] **Step 4: Verificar**

Run: `pnpm lint`
Expected: sem erros.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

- [ ] **Step 5: Commit**

```bash
git add src/lib src/components src/app
git commit -m "feat: página de contato com mailto pré-preenchido e botão de copiar" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Verificação final e conferência manual

**Files:** nenhum arquivo novo; só correções do que a verificação apontar.

- [ ] **Step 1: Gate automático completo**

Run: `pnpm lint`
Expected: sem erros nem warnings novos.

Run: `pnpm exec next typegen && pnpm exec tsc --noEmit`
Expected: sem erros.

Run: `pnpm build`
Expected: build conclui; a tabela de rotas lista `/`, `/cases`, `/cases/[slug]` (com os 4 slugs), `/docencia`, `/sobre`, `/contato` e `/_not-found`. Nenhum erro de "uncached data", "runtime data" nem de `usePathname`.

- [ ] **Step 2: Conferir que a fonte Inter foi aplicada**

O mapeamento de fontes no `@theme inline` é a parte mais frágil (a referência circular original quebrava as fontes).

```bash
grep -rho "font-family:[^;}]*inter[^;}]*" .next/static/chunks/*.css | sort -u | head
```

Expected: ao menos uma ocorrência referenciando `var(--font-inter)`. Se vier vazio, confirmar com `grep -rho "\-\-font-sans:[^;]*" .next/static/chunks/*.css | sort -u`; se aparecer `var(--font-sans)` de novo, o Step 2 da Task 1 não foi aplicado.

- [ ] **Step 3: Conferência manual no navegador**

Run: `pnpm dev` e abrir `http://localhost:3000`.

Conferir:

1. Sidebar escura com foto, nome, cargo, cidade e selo de disponibilidade; cinco itens numerados; os quatro cases como subitens de Cases.
2. Clicar em cada item: a URL muda e o item ativo fica azul (e o subitem do case fica destacado em `/cases/<slug>`).
3. `Tab` a partir do topo: o primeiro foco é "Pular para o conteúdo", e Enter leva ao conteúdo.
4. Janela estreita (< 768 px): a sidebar some, aparece a barra com o botão de menu, o menu abre como gaveta e **fecha ao clicar num link**.
5. `/cases`: três grupos (Cases, Clientes e autorais, Estudos); Async Print API aparece sem links; links externos abrem em nova aba.
6. `/cases/bluedraft`, `/cases/xcupons`, `/cases/criativo-help-desk`, `/cases/avaliacao-pedagogica`: cabeçalho com metadados, seções numeradas, diagramas de fluxo, e "Próximo case" no fim. Avaliação Pedagógica mostra só "O fluxo" e "Status".
7. `/cases/inexistente`: página "Não encontrei essa página" **com a sidebar**. `/qualquer-coisa`: 404 simples **sem** a sidebar.
8. `/contato`: os dois botões abrem o cliente de e-mail com assunto e roteiro preenchidos; "Copiar e-mail" muda para "Copiado" por ~2 s.
9. `/docencia` e `/sobre`: conteúdo completo, sem placeholders tracejados.

- [ ] **Step 4: Corrigir o que a conferência apontar e commitar**

Para cada problema, corrigir no arquivo correspondente, repetir o Step 1 e commitar com `fix:`.

- [ ] **Step 5: Encerrar o servidor de desenvolvimento**

Parar o `pnpm dev` antes de finalizar.
