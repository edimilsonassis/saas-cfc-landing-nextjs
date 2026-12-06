import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { cn } from "@/utils/utils"
import { AUDIENCE_HREF, AUDIENCE_ORDER, PERSONAS, TONE_CHIP, type Tone } from "./audiences"

// Fundo do "palco" ilustrado no topo de cada card — classes literais para o Tailwind enxergar.
const STAGE: Record<Tone, string> = {
  green: "from-primary/18 via-primary/6 to-transparent",
  blue: "from-sky-500/18 via-sky-500/6 to-transparent",
  amber: "from-amber-400/22 via-amber-400/7 to-transparent",
}

const ICON_TILE: Record<Tone, string> = {
  green: "bg-linear-to-br from-primary to-emerald-500",
  blue: "bg-linear-to-br from-sky-600 to-cyan-500",
  amber: "bg-linear-to-br from-amber-500 to-orange-400",
}

/** Três cards de entrada da home: cada um leva à página do seu público. */
export function AudienceCards() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {AUDIENCE_ORDER.map((a, i) => {
        const p = PERSONAS[a]
        const Icon = p.icon
        return (
          <Link
            key={a}
            href={AUDIENCE_HREF[a]}
            style={{ animationDelay: `${i * 90}ms` }}
            className="group relative flex flex-col overflow-hidden rounded-[24px] bg-card ring-1 ring-foreground/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 fill-mode-both hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(22,22,26,.45)] hover:ring-primary/45 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            {/* palco ilustrado */}
            <div className={cn("relative h-36 overflow-hidden bg-linear-to-b md:h-44", STAGE[p.cardTone])}>
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle,color-mix(in_oklch,var(--foreground),transparent_85%)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
              />
              <span
                className={cn(
                  "absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[22px] text-white shadow-[0_18px_40px_-16px_rgba(22,22,26,.55)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3",
                  ICON_TILE[p.cardTone]
                )}
              >
                <Icon className="size-10" strokeWidth={1.75} />
              </span>
              {p.cardChips.map((chip, ci) => (
                <span
                  key={chip.label}
                  className={cn(
                    "absolute flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.5 text-[12px] font-semibold shadow-sm ring-1 ring-foreground/8 backdrop-blur transition-transform duration-300",
                    ci === 0 ? "top-6 left-5 group-hover:-translate-y-1" : "right-5 bottom-6 group-hover:translate-y-1"
                  )}
                >
                  <span className={cn("size-2 rounded-full", TONE_CHIP[chip.tone], "bg-current")} />
                  {chip.label}
                </span>
              ))}
            </div>

            {/* conteúdo */}
            <div className="flex flex-1 flex-col p-7 pt-6">
              <span className={cn("mb-3 inline-flex w-fit rounded-full px-2.5 py-1 text-[12px] font-bold", TONE_CHIP[p.cardTone])}>
                {p.label}
              </span>
              <h2 className="font-heading text-[1.4rem] leading-tight font-extrabold tracking-tight">{p.cardTitle}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{p.cardText}</p>
              <ul className="mt-5 mb-7 flex flex-col gap-2">
                {p.cardBullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-[13.5px] font-medium">
                    <Check className="size-4 flex-none text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
                <span className="text-[15px] font-semibold text-primary">{p.cardCta}</span>
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
