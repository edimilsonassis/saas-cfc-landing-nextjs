import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Coins,
  FileText,
  LayoutDashboard,
  MapPin,
  Smartphone,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Hero } from "./_components/hero"
import { Pricing } from "./_components/pricing"
import { Faq } from "./_components/faq"
import { FAQ_ITEMS } from "./_components/faq-data"
import { LINKS } from "./_components/links"
import { CookieConsent } from "./_components/cookie-consent"
import { SiteHeader } from "./_components/site-header"
import { SiteFooter } from "./_components/site-footer"

function Feature({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: string }) {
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

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-primary">
      {children}
    </span>
  )
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "CanalCNH",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android, iOS",
        description:
          "Plataforma de gestão para autoescolas (CFC) e instrutores autônomos, com app para o aluno encontrar e agendar aulas.",
        offers: {
          "@type": "Offer",
          price: "149.90",
          priceCurrency: "BRL",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============ HEADER ============ */}
      <SiteHeader />

      {/* ============ HERO (client island) ============ */}
      <Hero />

      {/* ============ ALUNO ============ */}
      <section id="alunos" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Para o aluno</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Da matrícula à habilitação, tudo na palma da mão
            </h2>
            <p className="text-lg text-muted-foreground">
              Baixe o app <strong className="text-foreground">Agenda CFC</strong>, encontre uma autoescola ou
              instrutor da sua região e conduza sua jornada sem papel e sem fila.
            </p>
          </div>

          <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { n: 1, icon: Smartphone, title: "Baixe e cadastre-se", text: "Crie sua conta em segundos. Cadastro rápido, sem burocracia — depois você escolhe o seu CFC." },
              { n: 2, icon: MapPin, title: "Encontre pela sua região", text: "Use sua localização ou busque por cidade. Mostramos os CFCs e instrutores mais perto de você." },
              { n: 3, icon: CalendarDays, title: "Agende e acompanhe", text: "Marque aulas com o instrutor, veja o valor antes de confirmar e acompanhe cada aula pelo app." },
            ].map((s) => (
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

      {/* ============ CFC ============ */}
      <section id="cfcs" className="scroll-mt-20 border-y border-border bg-primary/[0.04] py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[.95fr_1.05fr] lg:px-10">
          <div>
            <Eyebrow>Para o seu CFC</Eyebrow>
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
              <Button asChild variant="outline" size="lg" className="h-12 rounded-4xl px-6">
                <a href="#planos">Ver planos</a>
              </Button>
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

      {/* ============ AUTONOMO ============ */}
      <section id="autonomos" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Para o instrutor autônomo</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Trabalhe por conta própria com estrutura de escola grande
            </h2>
            <p className="text-lg text-muted-foreground">
              Você se cadastra como seu próprio ambiente e ganha o mesmo poder de um CFC — só que no seu nome.
              Sua agenda, seus alunos, suas cobranças e contratos, sem sócio e sem sistema caro.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: CalendarDays, title: "Sua agenda, suas regras", text: "Defina disponibilidade semanal e horários extras. Os alunos agendam só no que você abre." },
              { icon: Coins, title: "Cobrança organizada", text: "Registre pacotes, aulas avulsas e mensalidades. Acompanhe quem já pagou e o que falta receber." },
              { icon: FileText, title: "Contrato profissional", text: "Gere contratos a partir do seu modelo e envie por e-mail. Passe seriedade desde a primeira aula." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl bg-card p-8 ring-1 ring-foreground/10">
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="size-6" />
                </span>
                <h3 className="mb-2 text-lg font-semibold">{c.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 text-center">
            <Button asChild size="lg" className="h-12 rounded-4xl px-6 text-base">
              <Link href={LINKS.register}>Começar como autônomo — grátis por 14 dias</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ============ PLANOS ============ */}
      <section id="planos" className="scroll-mt-20 border-t border-border bg-primary/[0.04] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto max-w-xl text-center">
            <Eyebrow>Planos</Eyebrow>
            <h2 className="font-heading mt-4 mb-3.5 text-4xl font-extrabold tracking-tight text-balance">
              Um preço justo para cada tamanho
            </h2>
            <p className="text-lg text-muted-foreground">
              Para o CFC e para o instrutor autônomo. Comece com 14 dias grátis, sem cartão. Cancele quando quiser.
            </p>
          </div>
          <Pricing />
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mb-11 text-center">
            <Eyebrow>Dúvidas frequentes</Eyebrow>
            <h2 className="font-heading mt-4 text-[2.35rem] font-extrabold tracking-tight text-balance">
              Perguntas de quem está começando
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-6 pb-24 lg:px-10">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] px-8 py-16 text-center"
          style={{ background: "linear-gradient(135deg,#2f5e3d 0%,#3F774E 50%,#2fae74 130%)" }}
        >
          <h2 className="font-heading relative text-4xl font-extrabold tracking-tight text-white text-balance">
            Pronto para tirar o seu CFC do papel?
          </h2>
          <p className="relative mx-auto mt-3.5 mb-7 max-w-xl text-lg text-white/85">
            Alunos encontram você, você organiza tudo em um lugar. Comece grátis hoje — leva menos de 5 minutos.
          </p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-4xl bg-white px-6 text-[15px] text-primary hover:bg-white/90">
              <Link href={LINKS.register}>
                Começar grátis
                <ArrowRight className="size-4.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-4xl border-white/30 bg-white/10 px-6 text-[15px] text-white hover:bg-white/20 hover:text-white">
              <Link href={LINKS.appAndroid}>Baixar o app do aluno</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <SiteFooter />

      {/* ============ CONSENTIMENTO DE COOKIES (LGPD) ============ */}
      <CookieConsent />
    </>
  )
}
