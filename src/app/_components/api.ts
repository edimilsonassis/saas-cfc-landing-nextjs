// Leitura da API pública do CanalCNH no servidor da landing.
// Páginas estáticas com ISR: geradas no build, revalidadas na hora quando a API chama
// POST /api/revalidate (tag = caminho público) e, como rede de segurança, a cada 5 min.
// No build, API fora do ar = build falha (não publica dados errados). Depois, se a revalidação
// falhar, o Next continua servindo a última versão gerada.

/** 5 min (fallback se o webhook falhar). As páginas repetem o valor literal em `export const revalidate`. */
export const REVALIDATE_SECONDS = 300

const API_URL = (process.env.API_URL ?? "https://api.canalcnh.com.br").replace(/\/$/, "")

export async function fetchPublic<T>(path: string): Promise<T> {
  const url = `${API_URL}/api/public/${path}`
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: [path] },
  })
  if (!res.ok) {
    throw new Error(`Falha ao ler ${url}: HTTP ${res.status}`)
  }
  return ((await res.json()) as { data: T }).data
}
