import { GraduationCap } from "lucide-react"

// Marca CanalCNH — quadradinho com o ícone. Reutilizado no header e no footer.
export function Brand({ className }: { className?: string }) {
  return (
    <div className={className}>
      <span className="flex size-9 items-center justify-center rounded-[11px] bg-linear-to-br from-primary to-emerald-500 text-primary-foreground">
        <GraduationCap className="size-5" />
      </span>
    </div>
  )
}
