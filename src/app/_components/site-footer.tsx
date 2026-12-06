import Link from "next/link"
import { ShieldCheck } from "lucide-react"

import { Brand } from "./brand"
import { getCompany } from "./company"
import { LINKS } from "./links"

const columns = (contactHref: string): { title: string; links: [string, string][] }[] => [
  {
    title: "Produto",
    links: [
      ["Para alunos", "/aluno"],
      ["Para CFCs", "/cfc"],
      ["Instrutor autônomo", "/instrutor-autonomo"],
      ["Planos", "/cfc#planos"],
    ],
  },
  {
    title: "Empresa",
    links: [
      ["Sobre", "#"],
      ["Contato", contactHref],
      ["Dúvidas", "/#faq"],
      ["Blog", "#"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Termos de uso", LINKS.terms],
      ["Privacidade", LINKS.privacy],
      ["LGPD", LINKS.lgpd],
    ],
  },
]

// Contato vem dos dados da empresa no super-painel (revalida na hora via webhook, fallback 5 min, ver api.ts).
export async function SiteFooter() {
  const company = await getCompany()
  const contactEmail = company.email ?? company.privacyEmail
  const COLUMNS = columns(contactEmail ? `mailto:${contactEmail}` : "/lgpd")

  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4 lg:px-10">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-3.5 flex items-center gap-2.5">
            <Brand className="flex" />
            <span className="font-heading text-base font-extrabold">CanalCNH</span>
          </div>
          <p className="max-w-[280px] text-[13.5px] leading-relaxed text-muted-foreground">
            A plataforma que conecta alunos, CFCs e instrutores autônomos — da matrícula à habilitação.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <div className="mb-3.5 text-[13px] font-bold">{col.title}</div>
            <div className="flex flex-col gap-2.5 text-[13.5px]">
              {col.links.map(([label, href]) => (
                <Link key={label} href={href} className="text-muted-foreground transition-colors hover:text-primary">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl items-center justify-between border-t border-border px-6 pt-6 lg:px-10">
        <span className="text-[13px] text-muted-foreground">© 2026 CanalCNH. Todos os direitos reservados.</span>
        <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" /> Dados isolados por escola
        </span>
      </div>
    </footer>
  )
}
