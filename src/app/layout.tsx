import type { Metadata, Viewport } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "@/styles/globals.css"
import { cn } from "@/utils/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://canalcnh.com.br"

const TITLE = "CanalCNH — Encontre seu CFC e agende aulas pelo celular"
const DESCRIPTION =
  "A plataforma que conecta alunos, autoescolas (CFC) e instrutores autônomos. O aluno encontra e agenda pelo app; o CFC organiza agenda, alunos, contratos e financeiro em um só painel. 14 dias grátis."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · CanalCNH",
  },
  description: DESCRIPTION,
  applicationName: "CanalCNH",
  keywords: [
    "CFC",
    "autoescola",
    "Centro de Formação de Condutores",
    "instrutor autônomo",
    "aulas de direção",
    "agendamento de aulas",
    "gestão de autoescola",
    "app de autoescola",
    "CNH",
    "carteira de motorista",
  ],
  authors: [{ name: "CanalCNH" }],
  creator: "CanalCNH",
  publisher: "CanalCNH",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "CanalCNH",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1a12" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body className="bg-background text-foreground">{children}</body>
    </html>
  )
}
