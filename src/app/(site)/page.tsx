import { Building2, CalendarCheck, Smartphone, type LucideIcon } from "lucide-react"

import { AudienceCards } from "../_components/audience-cards"
import { faqFor } from "../_components/faq-data"
import { HERO_BACKGROUND, ProofStrip } from "../_components/hero"
import { getLowestMonthlyPrice } from "../_components/landing-plans"
import { Eyebrow, FaqSection, JsonLd, faqJsonLd } from "../_components/section"

const FLOW: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Smartphone,
    title: "O aluno encontra pelo app",
    text: "Busca por localização, escolhe o CFC ou instrutor e agenda a aula com o valor à vista.",
  },
  {
    icon: Building2,
    title: "A escola organiza no painel",
    text: "Agenda, contratos, cobranças e instrutores em um só lugar — CFC ou instrutor autônomo.",
  },
  {
    icon: CalendarCheck,
    title: "A aula acontece e fica registrada",
    text: "O instrutor marca presença pelo app e o aluno acompanha cada etapa até a habilitação.",
  },
]

// ISR: o menor preço (JSON-LD) vem da API (revalida na hora via webhook, fallback 5 min).
export const revalidate = 300

export default async function HomePage() {
  const faq = faqFor("home")
  const lowestPrice = await getLowestMonthlyPrice()

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "CanalCNH",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, Android, iOS",
              description:
                "Plataforma de gestão para autoescolas (CFC) e instrutores autônomos, com app para o aluno encontrar e agendar aulas.",
              ...(lowestPrice !== null && {
                offers: { "@type": "AggregateOffer", lowPrice: lowestPrice.toFixed(2), priceCurrency: "BRL" },
              }),
            },
            faqJsonLd(faq),
          ],
        }}
      />

      {/* ============ HERO + ESCOLHA DE PERFIL ============ */}
      <section className="relative overflow-hidden" style={{ background: HERO_BACKGROUND }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 lg:px-10 lg:pt-20">
          <div className="mx-auto mb-12 max-w-3xl text-center animate-in fade-in slide-in-from-bottom-3 duration-700">
            <Eyebrow>Da matrícula à habilitação</Eyebrow>
            <h1 className="font-heading mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
              Uma plataforma para toda a jornada da CNH
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              O CanalCNH conecta alunos, autoescolas e instrutores autônomos. Escolha o seu perfil e veja como
              funciona para você.
            </p>
          </div>
          <AudienceCards />
        </div>
        <ProofStrip />
      </section>

      {/* ============ COMO SE CONECTA ============ */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Aluno e escola na mesma plataforma
            </h2>
            <p className="text-lg text-muted-foreground">
              O que o aluno faz no app aparece na hora para a escola — sem ligação, sem planilha, sem papel.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FLOW.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl bg-card p-7 ring-1 ring-foreground/10">
                <div className="mb-3.5 flex items-center gap-3">
                  <span className="flex size-8.5 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.icon className="size-5.5" />
                  </span>
                </div>
                <h3 className="mb-1.5 text-lg font-semibold">{s.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <div className="border-t border-border bg-primary/[0.04]">
        <FaqSection items={faq} />
      </div>
    </>
  )
}
