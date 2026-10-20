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
