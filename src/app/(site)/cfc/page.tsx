import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDays, FileText, LayoutDashboard, Users, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { faqFor } from "../../_components/faq-data"
import { PersonaHero } from "../../_components/hero"
import { getLandingPlans } from "../../_components/landing-plans"
import { LINKS } from "../../_components/links"
import {
  Eyebrow,
  FaqSection,
  Feature,
  FinalCta,
  JsonLd,
  OtherAudiences,
  PlansSection,
  faqJsonLd,
} from "../../_components/section"

const TITLE = "Para o CFC — gestão completa da sua autoescola"
const DESCRIPTION =
  "Agenda sem conflito, alunos, instrutores, contratos e financeiro do seu CFC em um só painel, com app para aluno e instrutor. Teste 14 dias grátis, sem cartão."

// ISR: planos vêm da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cfc" },
  openGraph: { url: "/cfc", title: TITLE, description: DESCRIPTION },
}

export default async function CfcPage() {
  const faq = faqFor("cfc")
  const plans = await getLandingPlans("cfc")

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(faq) }} />

      <PersonaHero audience="cfc" hideSecondary={plans.length === 0} />

      {/* ============ RECURSOS ============ */}
      <section id="recursos" className="scroll-mt-20 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[.95fr_1.05fr] lg:px-10">
          <div>
            <Eyebrow>Tudo em um lugar</Eyebrow>
            <h2 className="font-heading mt-4 mb-4 text-4xl font-extrabold tracking-tight text-balance">
              Sua autoescola inteira em um só painel
            </h2>
            <p className="mb-7 text-lg text-muted-foreground">
              Chega de planilha e caderninho. Agenda, alunos, instrutores, contratos e financeiro — organizados,
              com cada CFC em seu próprio ambiente isolado.
            </p>
            <div className="grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2">
              <Feature icon={CalendarDays} title="Agenda sem conflito">Disponibilidade por instrutor e bloqueio de dupla marcação.</Feature>
              <Feature icon={Users} title="Alunos e instrutores">Cadastro, KPIs, histórico e presença/falta/atraso.</Feature>
              <Feature icon={FileText} title="Contratos automáticos">Gere de modelos .docx, exporte PDF/DOCX e envie por e-mail.</Feature>
              <Feature icon={Wallet} title="Financeiro sob controle">Cobranças, mensalidades, estornos e relatórios da escola.</Feature>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-4xl px-6">
                <Link href={LINKS.register}>Testar 14 dias grátis</Link>
              </Button>
              {plans.length > 0 && (
                <Button asChild variant="outline" size="lg" className="h-12 rounded-4xl px-6">
                  <a href="#planos">Ver planos</a>
                </Button>
              )}
            </div>
          </div>

          {/* painel mock */}
          <div className="overflow-hidden rounded-[20px] bg-card shadow-[0_24px_60px_-28px_rgba(22,22,26,.35)] ring-1 ring-foreground/10">
            <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-[12.5px] font-semibold text-muted-foreground">painel.canalcnh.com.br</span>
            </div>
            <div className="grid grid-cols-[150px_1fr] gap-4 bg-muted/20 p-5">
              <div className="flex flex-col gap-1.5">
                <span className="flex items-center gap-2 rounded-xl bg-primary px-2.5 py-2.5 text-[12.5px] font-semibold text-primary-foreground">
                  <LayoutDashboard className="size-4" /> Dashboard
                </span>
                {[
                  { icon: CalendarDays, label: "Agenda" },
                  { icon: Users, label: "Alunos" },
                  { icon: Wallet, label: "Financeiro" },
                ].map((it) => (
                  <span key={it.label} className="flex items-center gap-2 px-2.5 py-2.5 text-[12.5px] text-muted-foreground">
                    <it.icon className="size-4" /> {it.label}
                  </span>
                ))}
              </div>
              <div>
                <div className="mb-3 grid grid-cols-3 gap-2.5">
                  {[
                    { k: "Aulas hoje", v: "18", accent: false },
                    { k: "Alunos ativos", v: "124", accent: false },
                    { k: "A receber", v: "R$ 9,4k", accent: true },
                  ].map((kpi) => (
                    <div key={kpi.k} className="rounded-xl bg-card p-3 ring-1 ring-foreground/6">
                      <div className="text-[11px] text-muted-foreground">{kpi.k}</div>
                      <div className={`text-[22px] font-extrabold ${kpi.accent ? "text-primary" : ""}`}>{kpi.v}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-card p-3.5 ring-1 ring-foreground/6">
                  <div className="mb-2.5 text-xs font-bold">Ocupação por instrutor</div>
                  <div className="flex flex-col gap-2.5">
                    {[
                      { name: "Carlos", pct: 86 },
                      { name: "Ana", pct: 72 },
                      { name: "Paulo", pct: 64 },
                    ].map((row) => (
                      <div key={row.name} className="flex items-center gap-2.5">
                        <span className="w-14 text-[11.5px] text-muted-foreground">{row.name}</span>
                        <span className="h-2 flex-1 rounded-full bg-muted">
                          <span className="block h-full rounded-full bg-primary" style={{ width: `${row.pct}%` }} />
                        </span>
                        <span className="text-[11px] text-muted-foreground">{row.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlansSection plans={plans} text="Comece com 14 dias grátis, sem cartão. Cancele quando quiser." />

      <FaqSection items={faq} title="Dúvidas de quem tem autoescola" />

      <FinalCta
        title="Pronto para tirar o seu CFC do papel?"
        text="Alunos encontram você, você organiza tudo em um lugar. Comece grátis hoje — leva menos de 5 minutos."
        primary={{ label: "Testar 14 dias grátis", href: LINKS.register }}
        secondary={{ label: "Já sou cliente", href: LINKS.login }}
      />

      <OtherAudiences current="cfc" />
    </>
  )
}
