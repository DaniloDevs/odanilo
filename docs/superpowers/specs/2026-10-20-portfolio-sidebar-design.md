# Portfólio Danilo Romão — estrutura com sidebar

Data: 2026-10-20 · Branch: `dev` · Base visual: artifact "Portfólio Danilo Romão", página V2 · Sidebar

## Objetivo

Transformar o scaffold `sidebar-04` do projeto em um portfólio com navegação lateral e cinco destinos: Início, Cases, Docência, Sobre e Contato. O conteúdo já existe no artifact (V1 com menu no topo e V2 com sidebar); este trabalho o porta para o Next.js e o organiza para uma migração futura para CMS.

Fora do escopo: backend, formulário de contato, modo escuro, bloco "Nesta página" da sidebar, imagens reais para os placeholders de Docência, testes automatizados.

## Decisões já tomadas

| Tema | Decisão |
|---|---|
| Projetos sem case | Ficam em `/cases`, nos grupos "Clientes e autorais" e "Estudos", no estilo da V2 |
| Contato | Página própria `/contato`, com `mailto:` pré-preenchido e botão de copiar. Sem backend |
| Conteúdo | Dados tipados em TypeScript, atrás de funções `async` (migração futura para CMS) |
| Idioma | Tipos, funções e código em inglês. Conteúdo exibido e URLs em pt-BR |
| Testes | Nenhum. Entrega validada por `pnpm lint`, `tsc --noEmit` e `pnpm build` |
| Tema | Somente claro. Sidebar escura fixa |

## Rotas

```
src/app/
  layout.tsx                      root único: fontes, lang="pt-BR", TooltipProvider, metadata base
  not-found.tsx                   404 de URL sem rota; enxuto, fora do shell
  (site)/
    layout.tsx                    shell: SidebarProvider + AppSidebar + SidebarInset
    not-found.tsx                 404 de notFound() com a sidebar
    page.tsx                      /
    cases/page.tsx                /cases
    cases/[slug]/page.tsx         /cases/bluedraft | xcupons | criativo-help-desk | avaliacao-pedagogica
    docencia/page.tsx             /docencia
    sobre/page.tsx                /sobre
    contato/page.tsx              /contato
```

Notas verificadas na documentação do Next 16.4.2 (`node_modules/next/dist/docs/`):

- `params` é `Promise<{ slug: string }>` e deve receber `await`, tanto em `page` quanto em `generateMetadata`.
- `generateStaticParams` pode ser síncrona ou `async` e substitui `getStaticPaths`.
- Route group `(site)` não entra na URL. Como `app/layout.tsx` continua único, não é um segundo root layout e não causa recarga completa entre rotas.
- `app/not-found.tsx` atende URLs sem rota e renderiza dentro do root layout, sem o shell. O `notFound()` chamado em `cases/[slug]` usa o `not-found.tsx` mais próximo, que fica em `(site)/`. **A verificar na implementação:** que o `(site)/not-found.tsx` realmente responde ao `notFound()` disparado de dentro do group.

**`cacheComponents` e `partialPrefetching` já estão ligados no `next.config.ts`** e mudam três regras:

- `params` é lido somente dentro de `<Suspense>`: a página do case é síncrona, repassa a promise `params` a um componente filho e este faz o `await` dentro do `Suspense`. Isso mantém o shell estático para slugs fora do `generateStaticParams`.
- `usePathname` (item ativo da sidebar) também fica dentro de `<Suspense>`, com um fallback que renderiza os mesmos itens sem destaque; sem isso o build falha nas rotas com parâmetro dinâmico.
- `dynamic`, `revalidate` e `dynamicParams` não existem nesse modo e não são usados. Um slug inexistente que chegue em runtime renderiza o `not-found` com status 200 (o streaming já começou); aceitável para este site.

Quando os dados vierem de um CMS, as funções de `@/content` que fizerem I/O devem usar a diretiva `'use cache'`.

Remover: `src/app/dashboard/` e o template padrão de `src/app/page.tsx`.

## Sidebar (`src/components/app-sidebar.tsx`)

- Variante `sidebar` (fixa, altura total), no lugar de `floating`. Largura via `--sidebar-width` no `SidebarProvider`.
- `SidebarHeader`: foto, nome, cargo, cidade e selo "Disponível: meio período ou contrato".
- `SidebarContent`: cinco itens numerados (01 Início, 02 Cases, 03 Docência, 04 Sobre, 05 Contato). Os quatro cases aparecem como subitens de Cases. Item ativo calculado com `usePathname`, com `aria-current="page"`.
- `SidebarFooter`: e-mail, LinkedIn, GitHub e botão âmbar da Techs Academy.
- Telas pequenas: drawer do `Sheet` já presente no shadcn, aberto por `SidebarTrigger` na barra superior.
- No shadcn com Base UI, links usam `render={<Link href=... />}` (não `asChild`), como já está no scaffold.
- Link "Pular para o conteúdo" antes da sidebar.
- No celular, clicar num link fecha a gaveta (`setOpenMobile(false)` via `useSidebar`).
- O item ativo usa o token `--sidebar-primary` (azul); o cabeçalho tem foto de 88 px em círculo.

## Camada de dados (`src/content/`)

```
types.ts     tipos
data/        os dados (profile.ts, cases.ts, projects.ts, teaching.ts, about.ts, contact.ts)
index.ts     única API pública; páginas e componentes importam só daqui
```

Regra: nenhuma página importa de `data/`. Ao migrar para CMS, só o corpo das funções de `index.ts` muda.

API (todas `async`):

```ts
getProfile(): Promise<Profile>
getCases(): Promise<Case[]>
getCase(slug: string): Promise<Case | null>
getNextCase(slug: string): Promise<Case | null>   // próximo na lista, circular
getOtherProjects(): Promise<OtherProject[]>
getStudies(): Promise<Study[]>
getTeaching(): Promise<Teaching>
getAbout(): Promise<About>
getContact(): Promise<Contact>   // título, apoio e roteiros dos mailto
```

Tipos principais:

```ts
type Profile = { name; role; city; availability; photo; email; links: { linkedin; github; academy } }

type Case = {
  slug: string
  title: string
  tagline: string                       // texto curto dos cards
  summary: string                       // texto do cabeçalho do case
  status: { label: string; tone: "production" | "development" | "internal" }
  featured?: boolean
  stack: string[]
  meta: { label: string; value: string }[]   // papel, período, repositório...
  links?: { label: string; href: string }[]   // omitido em projetos privados
  sections: CaseSection[]
}

// `kicker` é o rótulo ao lado do número da seção ("01 · O problema").
type CaseSection =
  | { type: "text"; title: string; kicker?: string; body: string[] }
  | { type: "flow"; title: string; kicker?: string; steps: FlowStep[]; facts?: { label: string; value: string }[] }
  | { type: "decisions"; title: string; kicker?: string; items: { title: string; body: string }[] }
  | { type: "list"; title: string; kicker?: string; items: string[] }

// Cobre os diagramas dos cases (blueprint → vigência → registro; origens → produto → aprovação; ciclo de vida).
type FlowStep = { kicker?: string; title: string; description?: string; tone?: "accent" | "dark"; via?: string }

type OtherProject = { name; kind: "client" | "own" | "team"; note?; summary; stack: string[]; links: { label; href }[] }
type Study = { name; summary; href }
```

`Teaching` e `About` seguem o conteúdo das páginas (atuação, disciplinas, filosofia, método, ciclos da Techs Academy, palestras; texto de apresentação, stack em grupos, trajetória por ano).

`featured` marca o case de destaque da Home (BlueDraft). A união discriminada de `CaseSection` mapeia para blocos de CMS.

## Visual

- Tokens em `src/app/globals.css`, não valores soltos nos componentes: `--primary` `#155DFC`; `--sidebar` `#030712` com texto `#D4D4D4`; `--academy` `#FE9A00`, usado somente no botão da Techs Academy; neutros do shadcn para o resto.
- Fontes: Inter (texto e títulos) no lugar do Geist Sans do scaffold; Geist Mono para rótulos ("01 / projetos") e chips de stack.
- Contraste mínimo 4,5:1, alvos de toque de 44 px, como na V2.
- Componentes em `src/components/`: `PageHeader`, `SectionHeading`, `CaseCard`, `ProjectRow`, `StackChips`, `CaseSections`, `CopyEmailButton`.

## Páginas

**Início (`/`)** — vitrine curta: hero (título "Desenvolvedor fullstack que diagnostica, estrutura e documenta sistemas", apoio, botões "Ver cases" e "Ler o case principal", chips de stack); Cases (BlueDraft em destaque + 3 cards + link para todos); Docência (3 pilares + bloco Techs Academy); chamada final para `/contato`. Experiência e texto "O método que une as duas coisas" não repetem aqui: vão para `/sobre`.

**Cases (`/cases`)** — cabeçalho "Sistemas em produção, entregas para clientes e estudos"; grupos Cases (4 `CaseCard`), Clientes e autorais (5 `ProjectRow`: Breno Sousa, iHelp, Mythic Codex, Async Print API, Smart.IA) e Estudos (4 cards: Gym Solid, SaaS Boilerplate, Code-Craft, pass.in).

**Case (`/cases/[slug]`)** — cabeçalho com status, stack e links (quando existirem), seções via `CaseSections`, e "próximo case". Conteúdo do BlueDraft vem de `V2-Case-BlueDraft`; os outros três vêm das páginas V1 (`Case-XCupons`, `Case-CriativoHelpDesk`, `Case-AvaliacaoPedagogica`), portando apenas o conteúdo. `generateStaticParams` a partir de `getCases()`; `generateMetadata` por case; slug inválido → `notFound()`.

**Docência (`/docencia`)** — conteúdo de `V2-Docencia`: atuação, disciplinas, filosofia de ensino, ficha de investigação, Techs Academy (ciclos e link Hotmart), palestra. Os três placeholders tracejados ("[ slide de aula ]" etc.) **não** são portados.

**Sobre (`/sobre`)** — foto, apresentação, stack em cinco grupos, trajetória por ano, cartões para Cases e Docência. Sem seção de contato.

**Contato (`/contato`)** — dois botões `mailto:` ("Tenho uma vaga" e "Tenho um projeto"), cada um com assunto e roteiro (empresa/contexto, escopo, prazo) montados com `encodeURIComponent`; botão **Copiar e-mail**; LinkedIn e GitHub; texto de disponibilidade. Sem formulário e sem backend.

## Copiar e-mail (`CopyEmailButton`, Client Component)

- `navigator.clipboard.writeText(email)`; em sucesso, o rótulo vira "Copiado" por ~2 s e a mudança é anunciada numa região `aria-live="polite"`.
- Se a API não existir ou falhar (contexto não seguro, permissão negada), o endereço é exibido selecionado para cópia manual. Não há falha silenciosa.
- É o único Client Component de conteúdo; o restante das páginas é Server Component.

## Erros e bordas

- Dois `not-found.tsx`: o de `(site)/` mantém a sidebar e oferece voltar a Cases/Início; o da raiz, sem shell, cobre URLs inexistentes.
- Links externos com `target="_blank"` e `rel="noopener noreferrer"`.
- Projeto privado sem link de código: o link é omitido, nunca um botão inerte.
- `metadata` por página ("Cases · Danilo Romão"); substitui "Create Next App". `lang="pt-BR"`.

## Verificação

Sem testes automatizados. Critério de pronto:

1. `pnpm lint` sem erros.
2. `pnpm exec tsc --noEmit` sem erros.
3. `pnpm build` conclui e pré-renderiza os quatro slugs de case.
4. Conferência manual no `pnpm dev`: navegação pelos cinco itens, item ativo, drawer em largura de celular, botão de copiar, `mailto:` abrindo com assunto e corpo, 404 de slug inválido com sidebar.

## Riscos e pontos em aberto

- **Avaliação Pedagógica está incompleto no artifact:** "O problema" e as três "Decisões" são só texto de preenchimento entre colchetes. O case é publicado com o fluxo e o status, e as seções de problema e decisões ficam para quando você escrever o conteúdo (há um comentário no arquivo de dados indicando onde).
- Os blocos tracejados de captura de tela dos cases (`[ tela do blueprint ]` etc.) também não são portados.
- A foto de perfil foi baixada do artifact (PNG 408×612) e vai para `public/danilo.png` na primeira tarefa.
- Checagem do `(site)/not-found.tsx` com `notFound()` (ver Rotas) e do `generateMetadata` lendo `params` sob Cache Components; o plano traz a correção documentada caso o build reclame.
