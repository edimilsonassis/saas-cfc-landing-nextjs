import {
  Building2,
  CalendarDays,
  FileText,
  GraduationCap,
  MapPin,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import { LINKS } from "./links"

// Os três públicos da landing. Cada um tem página própria; a home só mostra os cards de entrada.
export type Audience = "aluno" | "cfc" | "autonomo"

export type Tone = "green" | "amber" | "blue"

export const TONE_CHIP: Record<Tone, string> = {
  green: "bg-primary/10 text-primary",
  amber: "bg-amber-500/10 text-amber-600",
  blue: "bg-sky-600/10 text-sky-700",
}

export const AUDIENCE_HREF: Record<Audience, string> = {
  aluno: "/aluno",
  cfc: "/cfc",
  autonomo: "/instrutor-autonomo",
}

export const AUDIENCE_ORDER: Audience[] = ["aluno", "cfc", "autonomo"]

type Row = {
  icon: LucideIcon
  label: string
  meta: string
  tag: string
  tone: Tone
}

export type Persona = {
  icon: LucideIcon
  /** Rótulo curto (nav, cards). */
  label: string
  // ---- card da home ----
  cardTitle: string
  cardText: string
  cardBullets: string[]
  cardCta: string
  cardTone: Tone
  cardChips: { label: string; tone: Tone }[]
  // ---- hero da página dedicada ----
  tag: string
  h1: string
  sub: string
  ctaLabel: string
  ctaHref: string
  cta2Label: string
  cta2Href: string
  proof1: string
  proof2: string
  // ---- janela de produto do hero ----
  winlabel: string
  kicker: string
  title: string
  screenCta: string
  rows: Row[]
}

export const PERSONAS: Record<Audience, Persona> = {
  aluno: {
    icon: GraduationCap,
    label: "Sou aluno",
    cardTitle: "Quero tirar minha CNH",
    cardText: "Encontre uma autoescola ou instrutor perto de você e agende suas aulas pelo celular.",
    cardBullets: ["App grátis para o aluno", "Busca por localização", "Contrato e aulas no celular"],
    cardCta: "Sou aluno",
    cardTone: "green",
    cardChips: [
      { label: "CFC a 1,2 km", tone: "green" },
      { label: "Aula confirmada", tone: "blue" },
    ],
    tag: "Para você, aluno",
    h1: "Encontre sua autoescola e agende aulas pelo celular",
    sub: "O CanalCNH conecta você ao CFC ou instrutor da sua região. Agende, acompanhe cada aula e baixe seu contrato — tudo pelo app Canal CNH.",
    ctaLabel: "Baixar o app grátis",
    ctaHref: LINKS.appAndroid,
    cta2Label: "Como funciona",
    cta2Href: "#como-funciona",
    proof1: "Grátis para o aluno",
    proof2: "Encontre por localização",
    winlabel: "Canal CNH · app do aluno",
    kicker: "Perto de você",
    title: "Escolha seu CFC",
    screenCta: "Conectar à minha conta",
    rows: [
      { icon: MapPin, label: "Auto Escola Bom Motorista", meta: "Centro · 1,2 km", tag: "Aberto", tone: "green" },
      { icon: MapPin, label: "CFC Direção Segura", meta: "Jardim América · 2,4 km", tag: "Aberto", tone: "green" },
      { icon: Users, label: "Carlos — Instrutor autônomo", meta: "Categoria B · 3,0 km", tag: "Novo", tone: "blue" },
    ],
  },
  cfc: {
    icon: Building2,
    label: "Sou CFC",
    cardTitle: "Tenho uma autoescola",
    cardText: "Agenda, alunos, instrutores, contratos e financeiro do seu CFC em um só painel.",
    cardBullets: ["Agenda sem conflito", "Contratos e cobranças", "14 dias grátis, sem cartão"],
    cardCta: "Sou CFC",
    cardTone: "blue",
    cardChips: [
      { label: "18 aulas hoje", tone: "blue" },
      { label: "R$ 9,4k a receber", tone: "green" },
    ],
    tag: "Para o seu CFC",
    h1: "Gerencie todo o seu CFC em um só painel",
    sub: "Agenda, alunos, instrutores, contratos e financeiro no mesmo lugar — com o ambiente da sua escola totalmente isolado. Menos planilha, mais aulas.",
    ctaLabel: "Testar 14 dias grátis",
    ctaHref: LINKS.register,
    cta2Label: "Ver planos",
    cta2Href: "#planos",
    proof1: "Sem cartão para testar",
    proof2: "Cancele quando quiser",
    winlabel: "painel.canalcnh.com.br",
    kicker: "Hoje · terça",
    title: "Agenda do dia",
    screenCta: "Abrir agenda completa",
    rows: [
      { icon: CalendarDays, label: "08:00 · João Pedro", meta: "Instrutor Carlos · Categoria B", tag: "Confirmada", tone: "green" },
      { icon: CalendarDays, label: "09:30 · Marina Alves", meta: "Instrutora Ana · Categoria A", tag: "Aguardando", tone: "amber" },
      { icon: Wallet, label: "Mensalidade gerada", meta: "12 alunos · vence dia 10", tag: "R$ 3,4k", tone: "green" },
    ],
  },
  autonomo: {
    icon: UserRound,
    label: "Instrutor autônomo",
    cardTitle: "Dou aulas por conta própria",
    cardText: "Tenha a estrutura de uma autoescola no seu nome: agenda, alunos, cobranças e contratos.",
    cardBullets: ["Tudo no seu nome", "Alunos te encontram pelo app", "Comece em minutos"],
    cardCta: "Sou instrutor autônomo",
    cardTone: "amber",
    cardChips: [
      { label: "Seg 14:00 · Rafael", tone: "amber" },
      { label: "Pacote pago", tone: "green" },
    ],
    tag: "Para o instrutor autônomo",
    h1: "Seja seu próprio CFC, sem sistema caro",
    sub: "Cadastre-se como seu próprio ambiente e use o mesmo poder de uma autoescola — no seu nome. Sua agenda, seus alunos, suas cobranças e contratos.",
    ctaLabel: "Começar como autônomo",
    ctaHref: LINKS.register,
    cta2Label: "Ver planos",
    cta2Href: "#planos",
    proof1: "Tudo no seu nome",
    proof2: "Comece em minutos",
    winlabel: "CanalCNH · instrutor",
    kicker: "Sua semana",
    title: "Meus alunos",
    screenCta: "Definir disponibilidade",
    rows: [
      { icon: CalendarDays, label: "Seg 14:00 · Rafael", meta: "Aula prática · Categoria B", tag: "Confirmada", tone: "green" },
      { icon: Wallet, label: "Pacote de 10 aulas", meta: "Beatriz · 6 de 10 usadas", tag: "Pago", tone: "green" },
      { icon: FileText, label: "Contrato enviado", meta: "Beatriz · por e-mail", tag: "PDF", tone: "blue" },
    ],
  },
}
