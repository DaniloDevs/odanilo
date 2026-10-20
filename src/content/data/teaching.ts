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
