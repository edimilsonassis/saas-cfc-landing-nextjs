import type { MetadataRoute } from "next"

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://canalcnh.com.br").replace(/\/$/, "")

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/aluno", 0.9],
    ["/cfc", 0.9],
    ["/instrutor-autonomo", 0.9],
    ["/termos", 0.3],
    ["/privacidade", 0.3],
    ["/lgpd", 0.3],
  ]
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority }))
}
