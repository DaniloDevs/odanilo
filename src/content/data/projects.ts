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
