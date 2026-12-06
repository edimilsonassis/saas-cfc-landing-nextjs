// Planos exibidos na landing, gerenciados no super-painel ("Planos da landing").
// ISR com revalidação sob demanda: ver api.ts.

import { fetchPublic } from "./api"
import type { Audience } from "./audiences"

export type LandingPlan = {
  id: number
  name: string
  description: string | null
  /** Preço por mês no plano mensal. */
  monthly_price: number
  /** Preço total do plano anual. */
  annual_price: number
  features: string[]
  cta_label: string | null
  is_highlighted: boolean
}

/** Público na API (`tenants.type`) para cada página da landing. */
const API_AUDIENCE: Record<Exclude<Audience, "aluno">, "cfc" | "instructor"> = {
  cfc: "cfc",
  autonomo: "instructor",
}

type ByAudience = Record<"cfc" | "instructor", LandingPlan[]>

// Sem memo em módulo: o fetch com `revalidate` já é deduplicado/cacheado pelo Next, e um memo
// manteria preços antigos no servidor depois da revalidação.
async function all(): Promise<ByAudience> {
  const data = await fetchPublic<Partial<ByAudience>>("landing-plans")
  return { cfc: data.cfc ?? [], instructor: data.instructor ?? [] }
}

export async function getLandingPlans(audience: Exclude<Audience, "aluno">): Promise<LandingPlan[]> {
  return (await all())[API_AUDIENCE[audience]]
}

/** Menor preço mensal entre todos os planos (JSON-LD da home). */
export async function getLowestMonthlyPrice(): Promise<number | null> {
  const { cfc, instructor } = await all()
  const prices = [...cfc, ...instructor].map((p) => p.monthly_price)
  return prices.length ? Math.min(...prices) : null
}

/** Equivalente mensal e economia do anual frente a 12 mensalidades. */
export function annualBreakdown(plan: Pick<LandingPlan, "monthly_price" | "annual_price">) {
  const perMonth = plan.annual_price / 12
  const fullYear = plan.monthly_price * 12
  const savings = Math.max(fullYear - plan.annual_price, 0)
  const savingsPercent = fullYear > 0 ? Math.round((savings / fullYear) * 100) : 0
  return { perMonth, savings, savingsPercent }
}
