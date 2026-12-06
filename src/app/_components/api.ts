// Leitura da API pública do CanalCNH no servidor da landing.
// Páginas estáticas com ISR: geradas no build e revalidadas a cada 12 h (REVALIDATE_SECONDS).
// No build, API fora do ar = build falha (não publica dados errados). Depois, se a revalidação
// falhar, o Next continua servindo a última versão gerada.

/** 12 horas. As páginas repetem o valor literal em `export const revalidate` (exigência do Next). */
export const REVALIDATE_SECONDS = 43200

const API_URL = (process.env.API_URL ?? "https://api.canalcnh.com.br").replace(/\/$/, "")

export async function fetchPublic<T>(path: string): Promise<T> {
  const url = `${API_URL}/api/public/${path}`
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  })
  if (!res.ok) {
    throw new Error(`Falha ao ler ${url}: HTTP ${res.status}`)
  }
  return ((await res.json()) as { data: T }).data
}
