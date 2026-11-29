"use client"

import Link from "next/link"
import { useResearchStore } from "@/stores/research-store"
import { Bookmark, BookmarkCheck, ChevronRight, ExternalLink, FileText, Newspaper } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/layout/section-heading"
import { formatDateLabel } from "@/lib/formatters/market"
import type { IntelligenceItem, Stock } from "@/types/domain"
import { cn } from "@/lib/utils"
import { EmptyState } from "@/components/layout/empty-state"

const importanceStyle: Record<IntelligenceItem["importance"], string> = {
  critical: "bg-warning/15 text-foreground",
  high: "bg-accent text-accent-foreground",
  medium: "bg-muted text-muted-foreground",
  low: "bg-muted/70 text-muted-foreground",
}

interface IntelligenceFeedProps {
  items: IntelligenceItem[]
  limit?: number
  stocks?: Stock[]
  showAllLink?: boolean
  emptyTitle?: string
  emptyDescription?: string
}

export function IntelligenceFeed({ items, limit = 3, stocks = [], showAllLink = true, emptyTitle = "No sample updates", emptyDescription = "There are no illustrative updates for this view." }: IntelligenceFeedProps) {
  const stockById = new Map(stocks.map((stock) => [stock.id, stock]))
  const savedItemIds = useResearchStore((state) => state.savedItemIds)
  const toggleSavedItem = useResearchStore((state) => state.toggleSavedItem)
  const hasHydrated = useResearchStore((state) => state.hasHydrated)

  return (
    <section aria-labelledby="intelligence-heading">
      <SectionHeading
        id="intelligence-heading"
        title="Company intelligence"
        description="Company updates and related market context, with sample source attribution."
        action={showAllLink ? (
          <Link href="/intelligence" className={buttonVariants({ variant: "ghost", size: "sm", className: "h-8 text-xs text-muted-foreground" })}>
            View feed <ChevronRight data-icon="inline-end" aria-hidden="true" />
          </Link>
        ) : undefined}
      />
      <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-[0_1px_2px_rgba(20,36,54,0.025)]">
        {items.slice(0, limit).map((item, index) => {
          const isSaved = hasHydrated && savedItemIds.includes(item.id)
          const SourceIcon = item.sourceType === "official" ? FileText : Newspaper
          const relationships = item.relationships?.length ? item.relationships : [item.relationship]
          return (
            <article key={item.id} className={cn("px-4 py-4 sm:px-5", index > 0 && "border-t border-border/70")}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"><SourceIcon size={15} aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="h-5 px-1.5 text-[9px]">{item.category}</Badge>
                    {relationships.map((relationship) => <Badge key={relationship} variant="outline" className="h-5 px-1.5 text-[9px] text-muted-foreground">{relationship}</Badge>)}
                    <Badge variant="secondary" title="Editorial attention only; not a price-direction assessment." className={cn("h-5 px-1.5 text-[9px] capitalize", importanceStyle[item.importance])}>{item.importance} · attention</Badge>
                  </div>
                  <h3 className="mt-1.5 text-[13px] font-semibold leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">{item.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Associated companies">
                    {item.companyIds.map((companyId) => {
                      const stock = stockById.get(companyId)
                      return stock ? <Link key={companyId} href={`/stocks/${encodeURIComponent(stock.symbol)}`} className="rounded-md bg-muted px-2 py-1 text-[9px] font-medium text-muted-foreground hover:text-foreground" title={stock.name}>{stock.symbol}<span className="sr-only"> — {stock.name}</span></Link> : null
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">
                    {[{ name: item.sourceName, type: item.sourceType, url: item.originalUrl }, ...(item.additionalSources ?? [])].map((source, sourceIndex) => (
                      <span key={`${source.name}-${sourceIndex}`} className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1">
                        {sourceIndex > 0 && <span aria-hidden="true">·</span>}
                        <Badge variant="outline" className="h-5 px-1.5 text-[9px]">{source.type === "official" ? "Official · example" : "Secondary · example"}</Badge>
                        <span>{source.name}</span>
                        {source.url && <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand underline-offset-2 hover:underline">Source portal <ExternalLink size={11} aria-hidden="true" /><span className="sr-only"> for {item.title}, {source.name}</span></a>}
                      </span>
                    ))}
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.publishedAt}>{formatDateLabel(item.publishedAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })}</time>
                  </div>
                  <details className="group mt-3 rounded-md border border-border/70 bg-background/50 px-3 py-2 open:bg-muted/30">
                    <summary className="cursor-pointer list-none text-[10px] font-medium text-muted-foreground outline-none marker:hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">View item details <span aria-hidden="true" className="ml-1 group-open:hidden">+</span><span aria-hidden="true" className="ml-1 hidden group-open:inline">−</span></summary>
                    <div className="mt-3 grid gap-3 border-t border-border/70 pt-3 text-[10px] sm:grid-cols-2">
                      <div><p className="font-semibold text-foreground">Company relationship</p><p className="mt-1 leading-relaxed text-muted-foreground">{relationships.join(" · ")} · manually assigned illustrative association</p></div>
                      <div><p className="font-semibold text-foreground">Source and timing</p><p className="mt-1 leading-relaxed text-muted-foreground">{item.sourceType === "official" ? "Primary source category" : "Secondary media category"} · published {formatDateLabel(item.publishedAt, { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })}{item.eventDate ? ` · event date ${formatDateLabel(item.eventDate, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}` : ""}</p></div>
                      {item.tags?.length ? <div className="sm:col-span-2"><p className="font-semibold text-foreground">Keywords</p><p className="mt-1 text-muted-foreground">{item.tags.join(" · ")}</p></div> : null}
                      <p className="sm:col-span-2 text-muted-foreground">Illustrative sample item. Importance is an attention cue, not an assessment of positive or negative impact.</p>
                    </div>
                  </details>
                </div>
                <Button type="button" variant="ghost" size="icon-sm" className="-mr-1 shrink-0 text-muted-foreground" aria-label={isSaved ? `Remove ${item.title} from saved research` : `Save ${item.title} to research`} aria-pressed={isSaved} onClick={() => toggleSavedItem(item.id)}>
                  {isSaved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
                </Button>
              </div>
            </article>
          )
        })}
        {items.length === 0 && <EmptyState icon={Newspaper} title={emptyTitle} description={emptyDescription} className="border-0 py-8" />}
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">All items and associations shown here are illustrative examples; source links open general publisher or official portals, not verified item-specific articles.</p>
    </section>
  )
}
