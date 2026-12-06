import { CalendarClock } from "lucide-react"

import { cn } from "@/utils/utils"
import type { Company } from "./company"
import { LEGAL } from "./legal-data"

// Casca de uma página legal: título, data de atualização e a área de texto estilizada.
export function LegalShell({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <article>
      <header className="mb-10 border-b border-border pb-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-balance">
          {title}
        </h1>
        {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
        <p className="mt-5 flex items-center gap-2 text-[13px] text-muted-foreground">
          <CalendarClock className="size-4 text-primary" />
          Última atualização: {LEGAL.updatedAt}
        </p>
      </header>
      <LegalProse>{children}</LegalProse>
    </article>
  )
}

// Estiliza HTML semântico (h2/h3/p/ul/ol/a/strong/table) sem plugin de typography.
function LegalProse({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "text-[15px] leading-relaxed text-muted-foreground",
        "[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:scroll-mt-24 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-foreground",
        "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground",
        "[&_p]:mb-4",
        "[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5",
        "[&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
        "[&_li]:pl-1",
        "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:opacity-80",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_table]:mb-5 [&_table]:w-full [&_table]:border-collapse [&_table]:text-[14px]",
        "[&_th]:border [&_th]:border-border [&_th]:bg-muted/40 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-foreground",
        "[&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_td]:align-top"
      )}
    >
      {children}
    </div>
  )
}

/** Link de e-mail, ou um texto alternativo quando o e-mail não foi cadastrado. */
export function MailLink({
  email,
  fallback = "nossos canais de atendimento",
}: {
  email: string | null
  fallback?: string
}) {
  return email ? <a href={`mailto:${email}`}>{email}</a> : <>{fallback}</>
}

/** "Razão social, CNPJ X, com sede em Y" (só as partes cadastradas). */
export function ControllerIdentity({ company }: { company: Company }) {
  return (
    <>
      {company.controllerName}
      {company.documentLabel && <>, {company.documentLabel}</>}
      {company.address && <>, com sede em {company.address}</>}
    </>
  )
}

// Bloco de destaque para o contato do controlador/encarregado (dados do super-painel).
export function ContactCard({ company }: { company: Company }) {
  return (
    <div className="mt-10 rounded-2xl bg-primary/[0.05] p-6 ring-1 ring-foreground/10">
      <h2 className="!mt-0 mb-2 font-heading text-lg font-extrabold text-foreground">
        Fale com a gente sobre seus dados
      </h2>
      <p className="!mb-2 text-[14.5px]">
        <strong>Controlador:</strong> {company.controllerName}
        {company.documentLabel && <> — {company.documentLabel}</>}
        {company.address && (
          <>
            <br />
            <strong>Endereço:</strong> {company.address}
          </>
        )}
      </p>
      {(company.dpoEmail || company.privacyEmail || company.phone) && (
        <p className="!mb-0 text-[14.5px]">
          {company.dpoEmail && (
            <>
              <strong>Encarregado (DPO):</strong>{" "}
              {company.dpoName ? <>{company.dpoName} — </> : null}
              <MailLink email={company.dpoEmail} />
              <br />
            </>
          )}
          {company.privacyEmail && (
            <>
              <strong>Privacidade:</strong>{" "}
              <MailLink email={company.privacyEmail} />
            </>
          )}
          {company.phone && (
            <>
              <br />
              <strong>Telefone:</strong> {company.phone}
            </>
          )}
        </p>
      )}
    </div>
  )
}
