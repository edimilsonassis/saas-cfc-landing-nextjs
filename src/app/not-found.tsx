import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CompassIcon, HomeIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CookieConsent } from "./_components/cookie-consent"
import { LINKS } from "./_components/links"
import { SiteFooter } from "./_components/site-footer"
import { SiteHeader } from "./_components/site-header"

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
}

// 404 global do App Router: rotas inexistentes respondem com status 404 e esta página.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex min-h-[calc(100svh-70px)] flex-col items-center justify-center overflow-hidden px-6 py-24 lg:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(63,119,78,0.14),transparent_70%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(63,119,78,0.08),transparent_50%)]" />

        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <span className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20">
            <CompassIcon className="size-8" />
          </span>

          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1.5 text-[13px] font-semibold text-primary">
            Erro 404
          </span>

          <h1 className="font-heading mt-4 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Página não encontrada
          </h1>

          <p className="mt-4 text-lg text-muted-foreground">
            O endereço que você acessou não existe ou foi movido. Volte para a página inicial ou acesse o painel do
            seu CFC.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-4xl px-6 text-[15px]">
              <Link href="/">
                <HomeIcon className="size-4.5" />
                Ir para o início
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-4xl px-6 text-[15px]">
              <Link href={LINKS.painel}>
                Acessar o painel
                <ArrowRight className="size-4.5" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
      <CookieConsent />
    </>
  )
}
