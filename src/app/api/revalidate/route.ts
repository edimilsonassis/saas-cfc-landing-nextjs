import { timingSafeEqual } from "node:crypto"
import { revalidateTag } from "next/cache"
import { NextResponse } from "next/server"

// Webhook da API: ao editar planos/empresa no super-painel, invalida o cache da landing na hora.
// Tags = caminhos públicos lidos em `fetchPublic` (ver _components/api.ts).
const ALLOWED_TAGS = ["landing-plans", "company"]

function validSecret(received: string | null): boolean {
  const expected = process.env.REVALIDATE_SECRET
  if (!expected || !received) return false
  const a = Buffer.from(received)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  if (!validSecret(request.headers.get("x-revalidate-secret"))) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  const body = (await request.json().catch(() => null)) as { tags?: unknown } | null
  const tags = Array.isArray(body?.tags)
    ? body.tags.filter((t): t is string => typeof t === "string" && ALLOWED_TAGS.includes(t))
    : ALLOWED_TAGS

  // expire: 0 = expira já (a próxima visita regenera com dados novos, sem servir o antigo).
  for (const tag of tags) revalidateTag(tag, { expire: 0 })

  return NextResponse.json({ revalidated: tags })
}
