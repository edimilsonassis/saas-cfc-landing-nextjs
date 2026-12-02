// Destinos dos CTAs da landing. Login/cadastro ficam no painel do cliente (outro domínio).
const PAINEL_URL = (process.env.NEXT_PUBLIC_PAINEL_URL ?? "https://painel.canalcnh.com.br").replace(/\/$/, "")

export const LINKS = {
  painel: PAINEL_URL,
  register: `${PAINEL_URL}/register`,
  login: `${PAINEL_URL}/login`,
  // TODO: trocar pelos links reais das lojas quando publicados.
  appAndroid: "#",
  appIos: "#",
  // Páginas legais (LGPD).
  privacy: "/privacidade",
  terms: "/termos",
  lgpd: "/lgpd",
} as const
