import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Brand } from "./brand"
import { LINKS } from "./links"

// Links de seção apontam para a home (`/#...`) para funcionarem também nas páginas legais.
const NAV = [
  { href: "/#alunos", label: "Para alunos" },
  { href: "/#cfcs", label: "Para CFCs" },
  { href: "/#autonomos", label: "Instrutor autônomo" },
  { href: "/#planos", label: "Planos" },
  { href: "/#faq", label: "Dúvidas" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <Brand className="flex" />
          <div className="leading-tight">
            <div className="font-heading text-[17px] font-extrabold tracking-tight">CanalCNH</div>
            <div className="text-[11px] font-medium text-muted-foreground">Gestão de CFCs e instrutores</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[14.5px] font-medium text-foreground/70 transition-colors hover:text-primary">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <Button asChild variant="outline" className="h-10 rounded-4xl px-4">
            <Link href={LINKS.login}>Entrar</Link>
          </Button>
          <Button asChild className="h-10 rounded-4xl px-4">
            <Link href={LINKS.register}>Começar grátis</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
