import Link from "next/link"
import { ArrowRight, CalendarDays, Check, Lock, ShieldCheck, Smartphone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/utils/utils"
import { PERSONAS, TONE_CHIP, type Audience } from "./audiences"

export const HERO_BACKGROUND =
  "radial-gradient(1100px 520px at 82% -8%, color-mix(in oklch, var(--primary), transparent 82%), transparent 60%)," +
  "radial-gradient(760px 420px at 8% 0%, color-mix(in oklch, var(--primary), transparent 88%), transparent 55%)," +
  "var(--background)"

const PROOF_STRIP = [
  { icon: ShieldCheck, label: "Dados isolados por escola" },
  { icon: Lock, label: "Conforme a LGPD" },
  { icon: CalendarDays, label: "14 dias grátis, sem cartão" },
  { icon: Smartphone, label: "App para aluno e instrutor" },
]

export function ProofStrip() {
  return (
    <div className="border-t border-border bg-background/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 lg:px-10">
        {PROOF_STRIP.map((c) => {
          const Icon = c.icon
          return (
            <div
              key={c.label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3.5 py-2 text-[13.5px] font-medium text-foreground/80"
            >
              <Icon className="size-4 text-primary" />
              {c.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Hero das páginas dedicadas (/aluno, /cfc, /instrutor-autonomo). */
export function PersonaHero({ audience, hideSecondary = false }: { audience: Audience; hideSecondary?: boolean }) {
  const p = PERSONAS[audience]
  const PersonaIcon = p.icon

  return (
    <section className="relative overflow-hidden" style={{ background: HERO_BACKGROUND }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pt-16 pb-20 lg:grid-cols-[1.08fr_.92fr] lg:px-10">
        {/* left */}
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-primary">
            <PersonaIcon className="size-3.5" />
            {p.tag}
          </span>
          <h1 className="font-heading mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
            {p.h1}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{p.sub}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-4xl px-6 text-[15px]">
              <Link href={p.ctaHref}>
                {p.ctaLabel}
                <ArrowRight className="size-4.5" />
              </Link>
            </Button>
            {!hideSecondary && (
              <Button asChild variant="outline" size="lg" className="h-12 rounded-4xl px-6 text-[15px]">
                <Link href={p.cta2Href}>{p.cta2Label}</Link>
              </Button>
            )}
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            {[p.proof1, p.proof2].map((proof) => (
              <div key={proof} className="flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground">
                <Check className="size-4 text-primary" />
                {proof}
              </div>
            ))}
          </div>
        </div>

        {/* right: product window */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="overflow-hidden rounded-[20px] bg-card shadow-[0_24px_60px_-28px_rgba(22,22,26,.35)] ring-1 ring-foreground/10">
            <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <div className="ml-2 flex items-center gap-1.5 text-[12.5px] font-semibold text-muted-foreground">
                <Lock className="size-3" />
                {p.winlabel}
              </div>
            </div>

            <div className="bg-primary/[0.035] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{p.kicker}</div>
                  <div className="font-heading text-xl font-extrabold tracking-tight">{p.title}</div>
                </div>
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <PersonaIcon className="size-5.5" />
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {p.rows.map((r) => {
                  const Icon = r.icon
                  return (
                    <div key={r.label} className="flex items-center gap-3 rounded-[14px] bg-card p-3 ring-1 ring-foreground/5">
                      <div className={cn("flex size-10 flex-none items-center justify-center rounded-[11px]", TONE_CHIP[r.tone])}>
                        <Icon className="size-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">{r.label}</div>
                        <div className="text-[12.5px] text-muted-foreground">{r.meta}</div>
                      </div>
                      <div className={cn("rounded-[14px] px-2.5 py-1 text-[12.5px] font-bold", TONE_CHIP[r.tone])}>{r.tag}</div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 flex h-11 w-full items-center justify-center rounded-4xl bg-primary text-sm font-medium text-primary-foreground">
                {p.screenCta}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProofStrip />
    </section>
  )
}
