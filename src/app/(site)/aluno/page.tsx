import type { Metadata } from "next"
import { CalendarDays, Clock, Coins, FileText, MapPin, Smartphone } from "lucide-react"

import { faqFor } from "../../_components/faq-data"
import { PersonaHero } from "../../_components/hero"
import { LINKS } from "../../_components/links"
import { Eyebrow, FaqSection, Feature, FinalCta, JsonLd, OtherAudiences, faqJsonLd } from "../../_components/section"

const TITLE = "Para o aluno — encontre sua autoescola e agende aulas pelo celular"
const DESCRIPTION =
  "Baixe o app Canal CNH, encontre um CFC ou instrutor perto de você, agende aulas com o valor à vista e baixe seu contrato. Grátis para o aluno."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/aluno" },
  openGraph: { url: "/aluno", title: TITLE, description: DESCRIPTION },
}

const STEPS = [
  { n: 1, icon: Smartphone, title: "Baixe e cadastre-se", text: "Crie sua conta em segundos. Cadastro rápido, sem burocracia — depois você escolhe o seu CFC." },
  { n: 2, icon: MapPin, title: "Encontre pela sua região", text: "Use sua localização ou busque por cidade. Mostramos os CFCs e instrutores mais perto de você." },
  { n: 3, icon: CalendarDays, title: "Agende e acompanhe", text: "Marque aulas com o instrutor, veja o valor antes de confirmar e acompanhe cada aula pelo app." },
]

export default function AlunoPage() {
  const faq = faqFor("aluno")

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(faq) }} />

      <PersonaHero audience="aluno" />

      {/* ============ COMO FUNCIONA ============ */}
      <section id="como-funciona" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Da matrícula à habilitação, tudo na palma da mão
            </h2>
            <p className="text-lg text-muted-foreground">
              Baixe o app <strong className="text-foreground">Canal CNH</strong>, encontre uma autoescola ou
              instrutor da sua região e conduza sua jornada sem papel e sem fila.
            </p>
          </div>

          <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl bg-card p-7 ring-1 ring-foreground/10">
                <div className="mb-3.5 flex items-center gap-3">
                  <span className="flex size-8.5 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground">
                    {s.n}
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

          <div className="rounded-2xl bg-primary/[0.04] p-10 ring-1 ring-foreground/6">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              <Feature icon={CalendarDays} title="Agende suas aulas">Escolha instrutor, dia e horário disponíveis.</Feature>
              <Feature icon={Coins} title="Preço transparente">Veja o custo da aula antes de confirmar.</Feature>
              <Feature icon={FileText} title="Contrato em PDF">Baixe seu contrato direto pelo app.</Feature>
              <Feature icon={Clock} title="Cancelou? Sem susto">Regra clara de 24h com crédito preservado.</Feature>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-border bg-primary/[0.04]">
        <FaqSection items={faq} title="Dúvidas de quem vai tirar a CNH" />
      </div>

      <div className="pt-24">
        <FinalCta
          title="Sua CNH começa no celular"
          text="Baixe o app grátis, encontre uma autoescola perto de você e agende a primeira aula hoje."
          primary={{ label: "Baixar o app grátis", href: LINKS.appAndroid }}
          secondary={{ label: "Já tenho conta", href: LINKS.login }}
        />
      </div>

      <OtherAudiences current="aluno" />
    </>
  )
}
