"use client"

import { useMemo, useState } from "react"
import { BookmarkCheck, RotateCcw, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { useResearchStore } from "@/stores/research-store"
import { useWatchlistStore } from "@/stores/watchlist-store"
import { filterIntelligenceItems, defaultIntelligenceFilters, type IntelligenceFilters } from "@/services/intelligence"
import type { IntelligenceCategory, IntelligenceItem, Importance, RelationshipTag, SourceType, Stock, Watchlist } from "@/types/domain"
import { cn } from "@/lib/utils"

interface IntelligenceWorkspaceProps {
  items: IntelligenceItem[]
  stocks: Stock[]
  initialWatchlists: Watchlist[]
}

type FeedView = "global" | "watchlist"

const importanceOptions: Importance[] = ["critical", "high", "medium", "low"]

export function IntelligenceWorkspace({ items, stocks, initialWatchlists }: IntelligenceWorkspaceProps) {
  const savedFilters = useResearchStore((state) => state.intelligenceFilters)
  const setSavedFilters = useResearchStore((state) => state.setIntelligenceFilters)
  const savedItemIds = useResearchStore((state) => state.savedItemIds)
  const hasHydrated = useResearchStore((state) => state.hasHydrated)
  const storedWatchlists = useWatchlistStore((state) => state.watchlists)
  const watchlistsHydrated = useWatchlistStore((state) => state.hasHydrated)
  const watchlists = watchlistsHydrated ? storedWatchlists : initialWatchlists
  const [view, setView] = useState<FeedView>("global")
  const [selectedWatchlistId, setSelectedWatchlistId] = useState(initialWatchlists[0]?.id ?? "")
  const [pageSize, setPageSize] = useState(8)
  const filters = hasHydrated ? savedFilters : defaultIntelligenceFilters

  const stocksById = useMemo(() => new Map(stocks.map((stock) => [stock.id, stock])), [stocks])
  const companyNameById = useMemo(() => new Map(stocks.map((stock) => [stock.id, `${stock.name} ${stock.symbol}`])), [stocks])
  const categories = useMemo(() => Array.from(new Set(items.map((item) => item.category))).sort(), [items])
  const relationships = useMemo(() => Array.from(new Set(items.flatMap((item) => item.relationships?.length ? item.relationships : [item.relationship]))).sort(), [items])
  const selectedWatchlist = watchlists.find((watchlist) => watchlist.id === selectedWatchlistId) ?? watchlists[0]
  const viewItems = useMemo(() => {
    if (view !== "watchlist" || !selectedWatchlist) return items
    return items.filter((item) => item.companyIds.some((companyId) => selectedWatchlist.stockIds.includes(companyId)))
  }, [items, selectedWatchlist, view])
  const filteredItems = useMemo(
    () => filterIntelligenceItems(viewItems, filters, companyNameById, savedItemIds),
    [companyNameById, filters, savedItemIds, viewItems],
  )
  const visibleItems = filteredItems.slice(0, pageSize)
  const filtersActive = filters.query !== "" || filters.companyId !== "all" || filters.category !== "all" || filters.importance !== "all" || filters.relationship !== "all" || filters.sourceType !== "all" || filters.dateFrom !== "" || filters.dateTo !== "" || filters.sort !== "latest" || filters.savedOnly

  function updateFilters(patch: Partial<IntelligenceFilters>) {
    setSavedFilters({ ...filters, ...patch })
    setPageSize(8)
  }

  function resetFilters() {
    setSavedFilters(defaultIntelligenceFilters)
    setPageSize(8)
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Signal, with context</p>
        <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Market intelligence</h1>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">Company-led coverage of market events, official notices and secondary reporting, with the relationship to each company made explicit.</p>
      </header>

      <IllustrativeAlert title="Illustrative intelligence only">Every headline, summary, relationship and date is sample content. This workspace is not connected to live sources; linked destinations are source portals and do not verify the example.</IllustrativeAlert>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80">
        <div role="tablist" aria-label="Intelligence feed view" className="flex gap-1">
          {([ ["global", "Global feed"], ["watchlist", "Watchlist feed"] ] as const).map(([value, label]) => (
            <button key={value} type="button" role="tab" aria-selected={view === value} aria-controls="intelligence-feed-panel" onClick={() => { setView(value); setPageSize(8) }} className={cn("border-b-2 px-3 py-2.5 text-xs font-medium transition-colors", view === value ? "border-brand text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>{label}</button>
          ))}
        </div>
        <button type="button" onClick={() => updateFilters({ savedOnly: !filters.savedOnly })} aria-pressed={filters.savedOnly} className={cn("inline-flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium transition-colors", filters.savedOnly ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
          <BookmarkCheck size={14} aria-hidden="true" /> Saved only
        </button>
      </div>

      <section className="rounded-xl border border-border/80 bg-card p-4 sm:p-5" aria-label="Filter intelligence updates">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div><h2 className="text-xs font-semibold text-foreground">Filter updates</h2><p className="mt-1 text-[10px] text-muted-foreground">Filters are remembered in this browser.</p></div>
          <Button variant="ghost" size="sm" disabled={!filtersActive} onClick={resetFilters}><RotateCcw data-icon="inline-start" aria-hidden="true" />Reset</Button>
        </div>
        <FieldGroup className="gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="intelligence-search">Search headlines, companies and keywords</FieldLabel>
            <div className="relative"><Search size={14} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input id="intelligence-search" className="pl-9" placeholder="Try ‘results’ or ‘RBI’" value={filters.query} onChange={(event) => updateFilters({ query: event.target.value })} /></div>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-company">Company</FieldLabel>
            <select id="intelligence-company" value={filters.companyId} onChange={(event) => updateFilters({ companyId: event.target.value })} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All companies</option>{stocks.map((stock) => <option key={stock.id} value={stock.id}>{stock.name} ({stock.symbol})</option>)}</select>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-category">Category</FieldLabel>
            <select id="intelligence-category" value={filters.category} onChange={(event) => updateFilters({ category: event.target.value as IntelligenceCategory | "all" })} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All categories</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}</select>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-importance">Importance</FieldLabel>
            <select id="intelligence-importance" value={filters.importance} onChange={(event) => updateFilters({ importance: event.target.value as Importance | "all" })} className="h-9 rounded-md border border-input bg-background px-3 text-xs capitalize text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All importance</option>{importanceOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-relationship">Relationship</FieldLabel>
            <select id="intelligence-relationship" value={filters.relationship} onChange={(event) => updateFilters({ relationship: event.target.value as RelationshipTag | "all" })} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All relationships</option>{relationships.map((value) => <option key={value} value={value}>{value}</option>)}</select>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-source">Source type</FieldLabel>
            <select id="intelligence-source" value={filters.sourceType} onChange={(event) => updateFilters({ sourceType: event.target.value as SourceType | "all" })} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="all">All sources</option><option value="official">Official / primary</option><option value="media">Secondary media</option></select>
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-date-from">Published from</FieldLabel>
            <Input id="intelligence-date-from" type="date" value={filters.dateFrom} onChange={(event) => updateFilters({ dateFrom: event.target.value })} />
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-date-to">Published to</FieldLabel>
            <Input id="intelligence-date-to" type="date" value={filters.dateTo} onChange={(event) => updateFilters({ dateTo: event.target.value })} />
          </Field>
          <Field>
            <FieldLabel htmlFor="intelligence-sort">Sort by</FieldLabel>
            <select id="intelligence-sort" value={filters.sort} onChange={(event) => updateFilters({ sort: event.target.value as IntelligenceFilters["sort"] })} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="latest">Latest</option><option value="oldest">Oldest</option><option value="importance">Importance</option></select>
          </Field>
        </FieldGroup>
      </section>

      <section id="intelligence-feed-panel" role="tabpanel" aria-label={view === "global" ? "Global intelligence feed" : "Watchlist intelligence feed"} className="flex flex-col gap-4">
        {view === "watchlist" && <Field className="max-w-sm"><FieldLabel htmlFor="intelligence-watchlist">Selected watchlist</FieldLabel><select id="intelligence-watchlist" value={selectedWatchlist?.id ?? ""} onChange={(event) => { setSelectedWatchlistId(event.target.value); setPageSize(8) }} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="" disabled>Select a watchlist</option>{watchlists.map((watchlist) => <option key={watchlist.id} value={watchlist.id}>{watchlist.name} · {watchlist.stockIds.length} companies</option>)}</select></Field>}
        <div className="flex items-center justify-between gap-3 text-[11px] text-muted-foreground" aria-live="polite"><p>Showing {visibleItems.length} of {filteredItems.length} updates · illustrative data</p><p className="hidden sm:block">Importance indicates attention priority, not event direction.</p></div>
        <IntelligenceFeed items={visibleItems} stocks={stocks} limit={visibleItems.length} showAllLink={false} emptyTitle={view === "watchlist" && !selectedWatchlist?.stockIds.length ? "This watchlist has no companies" : "No updates match these filters"} emptyDescription={view === "watchlist" && !selectedWatchlist?.stockIds.length ? "Add companies to this watchlist to see their related sample intelligence." : "Try changing the search, date range or filters, or reset them to see the full feed."} />
        {filteredItems.length > visibleItems.length && <div className="flex justify-center"><Button variant="outline" size="sm" onClick={() => setPageSize((size) => size + 8)}>Load more updates</Button></div>}
        {view === "watchlist" && selectedWatchlist && <p className="text-[10px] leading-relaxed text-muted-foreground">Indirect company associations are manually assigned illustrative examples, not verified relevance mapping.</p>}
      </section>
      <div className="sr-only" aria-live="polite">{stocksById.size} companies available for filtering.</div>
    </div>
  )
}
