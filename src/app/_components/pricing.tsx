"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/utils/utils"
import { annualBreakdown, type LandingPlan } from "./landing-plans"
import { LINKS } from "./links"

type Billing = "mensal" | "anual"

const DEFAULT_CTA = "Começar grátis"

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** Cards de preço com alternância mensal/anual. Planos vêm do build (ver landing-plans.ts). */
export function Pricing({ plans }: { plans: LandingPlan[] }) {
  const [billing, setBilling] = useState<Billing>("anual")
  const bestSavings = Math.max(0, ...plans.map((p) => annualBreakdown(p).savingsPercent))

  return (
    <div>
      {/* billing toggle */}
      <div className="mt-6 mb-3.5 flex justify-center">
        <div className="inline-flex gap-1 rounded-4xl border border-border bg-muted/60 p-1.5">
          {(["mensal", "anual"] as const).map((b) => {
            const active = billing === b
            return (
              <button
                key={b}
                onClick={() => setBilling(b)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-4xl px-5 text-sm font-semibold transition-all",
                  active ? "bg-background text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {b === "mensal" ? "Mensal" : "Anual"}
                {b === "anual" && bestSavings > 0 && (
                  <span className="rounded-[10px] bg-primary px-1.5 py-0.5 text-[11px] font-bold text-primary-foreground">
                    até {bestSavings}% off
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
      <p className="mb-8 text-center text-[13px] text-muted-foreground">
        {billing === "anual" ? "Plano anual — valor equivalente por mês." : "Flexível, cancele quando quiser."}
      </p>

      <div
        className={cn(
          "mx-auto grid grid-cols-1 items-stretch gap-6",
          plans.length === 1 && "max-w-sm",
          plans.length === 2 && "max-w-3xl md:grid-cols-2",
          plans.length >= 3 && "md:grid-cols-3"
        )}
      >
        {plans.map((plan) => {
          const { perMonth, savings } = annualBreakdown(plan)
          const price = billing === "anual" ? perMonth : plan.monthly_price
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl bg-card p-7",
                plan.is_highlighted
                  ? "shadow-[0_20px_50px_-24px_color-mix(in_oklch,var(--primary),transparent_50%)] ring-2 ring-primary"
                  : "ring-1 ring-foreground/10"
              )}
            >
              {plan.is_highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[14px] bg-primary px-3.5 py-1 text-xs font-bold text-primary-foreground">
                  Mais popular
                </div>
              )}
              <div
                className={cn(
                  "text-[13px] font-bold tracking-wide uppercase",
                  plan.is_highlighted ? "text-primary" : "text-muted-foreground"
                )}
              >
                {plan.name}
              </div>
              {plan.description && <p className="mt-1.5 text-sm text-muted-foreground">{plan.description}</p>}
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-xl font-bold text-muted-foreground">R$</span>
                <span className="font-heading text-[2.75rem] font-extrabold tracking-tight">{brl(price)}</span>
                <span className="text-[15px] text-muted-foreground">/mês</span>
              </div>
              <div className="mt-1 mb-5 min-h-[18px] text-[12.5px] text-muted-foreground">
                {billing === "anual"
                  ? `R$ ${brl(plan.annual_price)} por ano${savings > 0 ? ` · economize R$ ${brl(savings)}` : ""}`
                  : "no plano mensal"}
              </div>
              <Button
                asChild
                variant={plan.is_highlighted ? "default" : "outline"}
                className="mb-6 h-11 w-full rounded-4xl"
              >
                <Link href={LINKS.register}>{plan.cta_label || DEFAULT_CTA}</Link>
              </Button>
              {plan.features.length > 0 && (
                <ul className="flex flex-col gap-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm">
                      <Check className="size-4.5 flex-none text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
