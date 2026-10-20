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
