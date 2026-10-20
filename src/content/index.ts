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
