import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDays, Coins, FileText, MapPin, ShieldCheck, Smartphone } from "lucide-react"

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

const TITLE = "Para o instrutor autônomo — sua própria escola, no seu nome"
const DESCRIPTION =
  "Instrutor autônomo: tenha agenda, alunos, cobranças e contratos no seu nome, com a mesma estrutura de um CFC. Alunos te encontram pelo app. 14 dias grátis."

// ISR: planos vêm da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/instrutor-autonomo" },
  openGraph: { url: "/instrutor-autonomo", title: TITLE, description: DESCRIPTION },
}

const CARDS = [
  { icon: CalendarDays, title: "Sua agenda, suas regras", text: "Defina disponibilidade semanal e horários extras. Os alunos agendam só no que você abre." },
  { icon: Coins, title: "Cobrança organizada", text: "Registre pacotes, aulas avulsas e mensalidades. Acompanhe quem já pagou e o que falta receber." },
  { icon: FileText, title: "Contrato profissional", text: "Gere contratos a partir do seu modelo e envie por e-mail. Passe seriedade desde a primeira aula." },
]

export default async function InstrutorAutonomoPage() {
  const faq = faqFor("autonomo")
  const plans = await getLandingPlans("autonomo")

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(faq) }} />

      <PersonaHero audience="autonomo" hideSecondary={plans.length === 0} />

      {/* ============ RECURSOS ============ */}
      <section id="recursos" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Estrutura de escola grande</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Trabalhe por conta própria sem perder o controle
            </h2>
            <p className="text-lg text-muted-foreground">
              Você se cadastra como seu próprio ambiente e ganha o mesmo poder de um CFC — só que no seu nome.
              Sua agenda, seus alunos, suas cobranças e contratos, sem sócio e sem sistema caro.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CARDS.map((c) => (
              <div key={c.title} className="rounded-2xl bg-card p-8 ring-1 ring-foreground/10">
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="size-6" />
                </span>
                <h3 className="mb-2 text-lg font-semibold">{c.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-primary/[0.04] p-10 ring-1 ring-foreground/6">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
              <Feature icon={MapPin} title="Alunos te encontram">Você aparece na busca por localização do app do aluno.</Feature>
              <Feature icon={Smartphone} title="App do instrutor">Agenda do dia, presença, falta e atraso na palma da mão.</Feature>
              <Feature icon={ShieldCheck} title="Ambiente só seu">Alunos, agenda e financeiro isolados de outras escolas.</Feature>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="lg" className="h-12 rounded-4xl px-6 text-base">
              <Link href={LINKS.register}>Começar como autônomo — grátis por 14 dias</Link>
            </Button>
          </div>
        </div>
      </section>

      <PlansSection plans={plans} text="Planos pensados para quem dá aula por conta própria. Comece com 14 dias grátis, sem cartão." />

      <FaqSection items={faq} title="Dúvidas de quem dá aula por conta própria" />

      <FinalCta
        title="Sua escola, no seu nome"
        text="Organize agenda, alunos e cobranças como uma autoescola grande. Comece grátis hoje — leva menos de 5 minutos."
        primary={{ label: "Começar como autônomo", href: LINKS.register }}
        secondary={{ label: "Já tenho conta", href: LINKS.login }}
      />

      <OtherAudiences current="autonomo" />
    </>
  )
}
