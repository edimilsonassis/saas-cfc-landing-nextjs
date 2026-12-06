import { CookieConsent } from "../_components/cookie-consent"
import { SiteFooter } from "../_components/site-footer"
import { SiteHeader } from "../_components/site-header"

// Layout da home e das páginas de cada público (/aluno, /cfc, /instrutor-autonomo).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <CookieConsent />
    </>
  )
}
