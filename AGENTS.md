# AGENTS.md

Site público (landing) da CanalCNH, servido em `canalcnh.com.br` (o `www` redireciona para o domínio raiz).

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. Sem chamadas à API: conteúdo estático.
- Login e cadastro **não** ficam aqui: os CTAs apontam para o painel do cliente (`NEXT_PUBLIC_PAINEL_URL`,
  padrão `https://painel.canalcnh.com.br`). Ver `src/app/_components/links.ts`.
- Páginas legais (`/privacidade`, `/termos`, `/lgpd`) vivem aqui; textos em `src/app/_components/legal-data.ts`.
- `src/components/ui/button.tsx`, `src/utils/utils.ts` e `src/styles/globals.css` vieram do painel do cliente
  (mesmo tema shadcn). `src/styles/shadcn-tailwind.css` é cópia de `shadcn/tailwind.css` para não depender do pacote `shadcn`.
- Variáveis (build): `NEXT_PUBLIC_SITE_URL` (metadataBase/SEO) e `NEXT_PUBLIC_PAINEL_URL`.
- Validar com `bun run typecheck`, `bun run lint` e `bun run build`.
- Produção: serviço `landing` em `../docker-compose.prod.yml` (`dockerfile.prod`).
