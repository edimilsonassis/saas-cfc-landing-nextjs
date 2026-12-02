import { SiteHeader } from "../_components/site-header"
import { SiteFooter } from "../_components/site-footer"
import { CookieConsent } from "../_components/cookie-consent"

// Layout das páginas legais (/termos, /privacidade, /lgpd): mesmo header/footer da landing.
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">{children}</main>
      <SiteFooter />
      <CookieConsent />
    </>
  )
}
