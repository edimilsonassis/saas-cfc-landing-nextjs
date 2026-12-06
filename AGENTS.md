# AGENTS.md

Site público (landing) da CanalCNH, servido em `canalcnh.com.br` (o `www` redireciona para o domínio raiz).

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. Páginas estáticas com ISR de 12 h
  (`export const revalidate = 43200` nas páginas que leem a API; fetch em `src/app/_components/api.ts`).
- Dados vindos da API pública (super-painel): planos/preços `GET {API_URL}/api/public/landing-plans` ("Planos da landing",
  por público CFC/instrutor; `landing-plans.ts`) e dados da empresa `GET {API_URL}/api/public/company` (razão social,
  CNPJ, endereço, e-mails de privacidade/DPO nas páginas legais e contato do rodapé; `company.ts`). Mudanças aparecem em até 12 h.
  Sem fallback no build: API fora do ar = build falha; em produção, revalidação com erro mantém a última versão.
- Login e cadastro **não** ficam aqui: os CTAs apontam para o painel do cliente (`NEXT_PUBLIC_PAINEL_URL`,
  padrão `https://painel.canalcnh.com.br`). Ver `src/app/_components/links.ts`.
- Páginas legais (`/privacidade`, `/termos`, `/lgpd`) vivem aqui; textos em `src/app/_components/legal-data.ts`.
- `src/components/ui/button.tsx`, `src/utils/utils.ts` e `src/styles/globals.css` vieram do painel do cliente
  (mesmo tema shadcn). `src/styles/shadcn-tailwind.css` é cópia de `shadcn/tailwind.css` para não depender do pacote `shadcn`.
- Variáveis (build): `NEXT_PUBLIC_SITE_URL` (metadataBase/SEO), `NEXT_PUBLIC_PAINEL_URL` e `API_URL` (padrão `https://api.canalcnh.com.br`).
- Validar com `bun run typecheck`, `bun run lint` e `bun run build`.
- Produção: serviço `landing` em `../docker-compose.prod.yml` (`dockerfile.prod`).
