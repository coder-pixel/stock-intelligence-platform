"use client"

import Link from "next/link"
import { Bookmark, BookmarkX, ExternalLink, FileText, Newspaper } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { useResearchStore } from "@/stores/research-store"
import { formatDateLabel } from "@/lib/formatters/market"
import type { IntelligenceItem } from "@/types/domain"
import { cn } from "@/lib/utils"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { EmptyState } from "@/components/layout/empty-state"

export function SavedResearchWorkspace({ items }: { items: IntelligenceItem[] }) {
  const savedItemIds = useResearchStore((state) => state.savedItemIds)
  const hasHydrated = useResearchStore((state) => state.hasHydrated)
  const toggleSavedItem = useResearchStore((state) => state.toggleSavedItem)
  const savedItems = items.filter((item) => savedItemIds.includes(item.id))

  return (
    <div className="flex flex-col gap-6">
      <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Your research library</p><h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Saved research</h1><p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">Keep useful sample company updates in one place for later review.</p></div>
      <IllustrativeAlert title="Illustrative research saved locally">Saved items are demo summaries, not verified disclosures. Your saved list is stored in this browser.</IllustrativeAlert>
      {!hasHydrated ? <p className="py-12 text-center text-sm text-muted-foreground">Loading your saved items…</p> : savedItems.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
          {savedItems.map((item, index) => {
            const SourceIcon = item.sourceType === "official" ? FileText : Newspaper
            return <article key={item.id} className={cn("flex items-start gap-3 px-4 py-4 sm:px-5", index > 0 && "border-t border-border/70")}>
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"><SourceIcon size={15} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1"><p className="text-[10px] font-medium text-brand">{item.category} · {item.relationship} context</p><h2 className="mt-1.5 text-[13px] font-semibold leading-snug text-foreground">{item.title}</h2><p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">{item.summary}</p><p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">{item.sourceType === "official" ? "Primary source · example" : "Secondary media · example"}<span aria-hidden="true">·</span>{item.sourceName}<span aria-hidden="true">·</span><time dateTime={item.publishedAt}>{formatDateLabel(item.publishedAt, { day: "numeric", month: "short", year: "numeric" })}</time>{item.originalUrl && <a href={item.originalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand hover:underline">Original source <ExternalLink size={11} aria-hidden="true" /></a>}</p></div>
              <Button variant="ghost" size="icon-sm" aria-label={`Remove ${item.title} from saved research`} onClick={() => toggleSavedItem(item.id)}><BookmarkX aria-hidden="true" /></Button>
            </article>
          })}
        </div>
      ) : (
        <EmptyState icon={Bookmark} title="Nothing saved yet" description="Use the bookmark control on an intelligence update to add it to your research library." action={<Link href="/intelligence" className={buttonVariants({ variant: "outline", size: "sm" })}>Browse sample updates</Link>} className="min-h-64 px-5" />
      )}
    </div>
  )
}
