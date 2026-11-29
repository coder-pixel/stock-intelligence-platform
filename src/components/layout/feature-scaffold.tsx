import Link from "next/link"
import { ArrowRight, Check, CircleDashed, type LucideIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

interface FeatureScaffoldProps {
  title: string
  eyebrow: string
  description: string
  icon: LucideIcon
  capabilities: string[]
  nextStep: string
}

export function FeatureScaffold({ title, eyebrow, description, icon: Icon, capabilities, nextStep }: FeatureScaffoldProps) {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">{eyebrow}</p>
        <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">{title}</h1>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <section className="grid gap-6 rounded-2xl border border-border/80 bg-card p-5 shadow-[0_1px_2px_rgba(20,36,54,0.025)] md:grid-cols-[minmax(0,1.2fr)_minmax(240px,.8fr)] md:p-8" aria-labelledby="workspace-scaffold-heading">
        <div>
          <span className="grid size-11 place-items-center rounded-xl bg-accent text-brand"><Icon size={20} aria-hidden="true" /></span>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Workspace scaffold</p>
          <h2 id="workspace-scaffold-heading" className="mt-2 max-w-md text-xl font-semibold tracking-tight text-foreground">A considered place for your {title.toLowerCase()} workflow.</h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground">This route is ready to grow around your research process. The sample workspace does not connect to live market feeds or external accounts.</p>
          <Link href="/overview" className={buttonVariants({ size: "sm", className: "mt-5" })}>Back to overview <ArrowRight data-icon="inline-end" aria-hidden="true" /></Link>
        </div>
        <div className="rounded-xl border border-border/70 bg-muted/35 p-4 sm:p-5">
          <p className="text-xs font-semibold text-foreground">Designed for the next step</p>
          <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{nextStep}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {capabilities.map((capability, index) => (
              <li key={capability} className="flex items-start gap-2.5 text-[11px] leading-relaxed text-muted-foreground">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-border bg-card text-brand">{index === 0 ? <Check size={10} aria-hidden="true" /> : <CircleDashed size={10} aria-hidden="true" />}</span>
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
