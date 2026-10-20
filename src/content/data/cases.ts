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
