import Link from "next/link"
import { ArrowRight, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/utils/utils"
import { AUDIENCE_HREF, AUDIENCE_ORDER, PERSONAS, TONE_CHIP, type Audience } from "./audiences"
import { Faq } from "./faq"
import { type FaqItem } from "./faq-data"
import { type LandingPlan } from "./landing-plans"
import { Pricing } from "./pricing"

// Blocos reutilizados pela home e pelas páginas de cada público.

export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-primary">
      {children}
    </span>
  )
}

export function Feature({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: string }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5.5" />
      </span>
      <div>
        <h3 className="mb-1 text-base font-semibold">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

/** Seção de planos; sem planos ativos (super-painel), a seção não é renderizada. */
export function PlansSection({ text, plans }: { text: string; plans: LandingPlan[] }) {
  if (plans.length === 0) return null

  return (
    <section id="planos" className="scroll-mt-20 border-t border-border bg-primary/[0.04] py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow>Planos</Eyebrow>
          <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
            Um preço justo para cada tamanho
          </h2>
          <p className="text-lg text-muted-foreground">{text}</p>
        </div>
        <Pricing plans={plans} />
      </div>
    </section>
  )
}

export function FaqSection({ items, title = "Perguntas de quem está começando" }: { items: FaqItem[]; title?: string }) {
  return (
    <section id="faq" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="mb-11 text-center">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className="font-heading mt-4 text-[2.35rem] font-extrabold tracking-tight text-balance">{title}</h2>
        </div>
        <Faq items={items} />
      </div>
    </section>
  )
}

type CtaLink = { label: string; href: string }

export function FinalCta({ title, text, primary, secondary }: { title: string; text: string; primary: CtaLink; secondary?: CtaLink }) {
  return (
    <section className="px-6 pb-24 lg:px-10">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] px-8 py-16 text-center"
        style={{ background: "linear-gradient(135deg,#2f5e3d 0%,#3F774E 50%,#2fae74 130%)" }}
      >
        <h2 className="font-heading relative text-4xl font-extrabold tracking-tight text-balance text-white">{title}</h2>
        <p className="relative mx-auto mt-3.5 mb-7 max-w-xl text-lg text-white/85">{text}</p>
        <div className="relative flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-4xl bg-white px-6 text-[15px] text-primary hover:bg-white/90">
            <Link href={primary.href}>
              {primary.label}
              <ArrowRight className="size-4.5" />
            </Link>
          </Button>
          {secondary && (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-4xl border-white/30 bg-white/10 px-6 text-[15px] text-white hover:bg-white/20 hover:text-white"
            >
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

/** "Não é o seu caso?" — atalhos para as páginas dos outros públicos. */
export function OtherAudiences({ current }: { current: Audience }) {
  const others = AUDIENCE_ORDER.filter((a) => a !== current)
  return (
    <section className="px-6 pb-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 text-center text-sm font-semibold text-muted-foreground">Não é o seu caso?</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {others.map((a) => {
            const p = PERSONAS[a]
            const Icon = p.icon
            return (
              <Link
                key={a}
                href={AUDIENCE_HREF[a]}
                className="group flex items-center gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-24px_rgba(22,22,26,.35)] hover:ring-primary/40"
              >
                <span className={cn("flex size-12 flex-none items-center justify-center rounded-xl", TONE_CHIP[p.cardTone])}>
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-heading text-base font-bold">{p.cardTitle}</div>
                  <div className="truncate text-[13.5px] text-muted-foreground">{p.cardText}</div>
                </div>
                <ArrowRight className="size-5 flex-none text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
