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
