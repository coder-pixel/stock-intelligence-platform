"use client"

import Link from "next/link"
import { useResearchStore } from "@/stores/research-store"
import { Bookmark, BookmarkCheck, ChevronRight, FileText, Newspaper } from "lucide-react"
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
}

export function IntelligenceFeed({ items, limit = 3, stocks = [], showAllLink = true }: IntelligenceFeedProps) {
  const stockById = new Map(stocks.map((stock) => [stock.id, stock]))
  const savedItemIds = useResearchStore((state) => state.savedItemIds)
  const toggleSavedItem = useResearchStore((state) => state.toggleSavedItem)
  const hasHydrated = useResearchStore((state) => state.hasHydrated)

  return (
    <section aria-labelledby="intelligence-heading">
      <SectionHeading
        id="intelligence-heading"
        title="Company intelligence"
        description="A sample of company and sector updates."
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
          return (
            <article key={item.id} className={cn("px-4 py-4 sm:px-5", index > 0 && "border-t border-border/70")}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <SourceIcon size={15} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="h-5 px-1.5 text-[9px]">{item.category}</Badge>
                    <Badge variant="outline" className="h-5 px-1.5 text-[9px] text-muted-foreground">{item.relationship}</Badge>
                    <Badge variant="secondary" title="Editorial attention only; not a price-direction assessment." className={cn("h-5 px-1.5 text-[9px] capitalize", importanceStyle[item.importance])}>{item.importance} · editorial</Badge>
                  </div>
                  <h3 className="mt-1.5 text-[13px] font-semibold leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">{item.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Associated companies">
                    {item.companyIds.map((companyId) => {
                      const stock = stockById.get(companyId)
                      return stock ? <Link key={companyId} href={`/stocks/${encodeURIComponent(stock.symbol)}`} className="rounded-md bg-muted px-2 py-1 text-[9px] font-medium text-muted-foreground hover:text-foreground">{stock.symbol}<span className="sr-only"> — {stock.name}</span></Link> : null
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">
                    <Badge variant="outline" className="h-5 px-1.5 text-[9px]">{item.sourceType === "official" ? "Primary source · example" : "Secondary media · example"}</Badge>
                    <span>{item.sourceName}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.publishedAt}>{formatDateLabel(item.publishedAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })}</time>
                    <span aria-hidden="true">·</span>
                    {item.originalUrl ? <a href={item.originalUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline-offset-2 hover:underline">Open original source<span className="sr-only"> for {item.title}</span></a> : <span>Source link unavailable in sample</span>}
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="-mr-1 shrink-0 text-muted-foreground"
                  aria-label={isSaved ? `Remove ${item.title} from saved research` : `Save ${item.title} to research`}
                  aria-pressed={isSaved}
                  onClick={() => toggleSavedItem(item.id)}
                >
                  {isSaved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
                </Button>
              </div>
            </article>
          )
        })}
        {items.length === 0 && <EmptyState icon={Newspaper} title="No sample updates" description="There are no illustrative updates for this view." className="border-0 py-8" />}
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">Sample summaries are not sourced company disclosures. Original-source links are intentionally omitted from this mock dataset.</p>
    </section>
  )
}
