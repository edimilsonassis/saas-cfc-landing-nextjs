// Dados da empresa dona do CanalCNH (controlador dos dados na LGPD), cadastrados no super-painel
// em Configurações → Dados da empresa. ISR com revalidação sob demanda: ver api.ts.

import { fetchPublic } from "./api"

type PublicCompany = {
  configured: boolean
  legal_name: string | null
  display_name: string
  /** CNPJ/CPF já formatado. */
  document: string | null
  document_type: "cpf" | "cnpj" | null
  email: string | null
  phone: string | null
  /** Endereço em uma linha, já formatado. */
  address: string | null
  privacy_email: string | null
  dpo_name: string | null
  dpo_email: string | null
}

export type Company = {
  /** Razão social (ou nome de exibição, se ainda não cadastrada). */
  controllerName: string
  /** CNPJ/CPF formatado, ou null. */
  document: string | null
  documentType: "CNPJ" | "CPF"
  /** "CNPJ 00.000.000/0000-00" / "CPF ..." ou null. */
  documentLabel: string | null
  address: string | null
  email: string | null
  phone: string | null
  /** Canal de privacidade; cai no e-mail de contato quando não definido. */
  privacyEmail: string | null
  dpoName: string | null
  /** E-mail do DPO; cai no canal de privacidade quando não definido. */
  dpoEmail: string | null
}

export async function getCompany(): Promise<Company> {
  const c = await fetchPublic<PublicCompany>("company")
  const privacyEmail = c.privacy_email ?? c.email
  const documentType = c.document_type === "cpf" ? "CPF" : "CNPJ"
  return {
    controllerName: c.legal_name ?? c.display_name,
    document: c.document,
    documentType,
    documentLabel: c.document ? `${documentType} ${c.document}` : null,
    address: c.address,
    email: c.email,
    phone: c.phone,
    privacyEmail,
    dpoName: c.dpo_name,
    dpoEmail: c.dpo_email ?? privacyEmail,
  }
}
