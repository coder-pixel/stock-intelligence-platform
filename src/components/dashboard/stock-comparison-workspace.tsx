"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { BookmarkPlus, Check, Plus, Search, Trash2, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { EmptyState } from "@/components/layout/empty-state"
import { matchesStockQuery } from "@/services"
import { useComparisonStore } from "@/stores/comparison-store"
import type { FundamentalSnapshot, Stock } from "@/types/domain"
import { cn } from "@/lib/utils"

const MAX_COMPANIES = 4
const numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 })
const croreFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 })

const metrics = [
  { key: "revenueCrore", label: "Revenue", unit: "₹ crore", format: "crore" },
  { key: "revenueGrowthPercent", label: "Revenue growth", unit: "%", format: "percent" },
  { key: "netProfitCrore", label: "Net profit", unit: "₹ crore", format: "crore" },
  { key: "profitMarginPercent", label: "Net margin", unit: "%", format: "percent" },
  { key: "earningsPerShare", label: "Earnings per share", unit: "₹ / share", format: "currency" },
  { key: "priceToEarnings", label: "Price / earnings", unit: "x", format: "multiple" },
  { key: "returnOnEquityPercent", label: "Return on equity", unit: "%", format: "percent" },
  { key: "debtToEquity", label: "Debt / equity", unit: "x", format: "multiple" },
] as const

function formatMetric(value: number | null, format: (typeof metrics)[number]["format"]) {
  if (value === null) return "—"
  if (format === "crore") return croreFormat.format(value)
  if (format === "percent") return `${numberFormat.format(value)}%`
  if (format === "currency") return `₹${numberFormat.format(value)}`
  return `${numberFormat.format(value)}×`
}

function SavedAt({ date }: { date: string }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(date))}</time>
}

export function StockComparisonWorkspace({ stocks, fundamentals }: { stocks: Stock[]; fundamentals: FundamentalSnapshot[] }) {
  const selectedStockIds = useComparisonStore((state) => state.selectedStockIds)
  const savedComparisons = useComparisonStore((state) => state.savedComparisons)
  const hasHydrated = useComparisonStore((state) => state.hasHydrated)
  const setSelectedStockIds = useComparisonStore((state) => state.setSelectedStockIds)
  const saveComparison = useComparisonStore((state) => state.saveComparison)
  const loadComparison = useComparisonStore((state) => state.loadComparison)
  const deleteSavedComparison = useComparisonStore((state) => state.deleteSavedComparison)
  const [query, setQuery] = useState("")
  const [comparisonName, setComparisonName] = useState("")
  const stocksById = useMemo(() => new Map(stocks.map((stock) => [stock.id, stock])), [stocks])
  const fundamentalsById = useMemo(() => new Map(fundamentals.map((snapshot) => [snapshot.companyId, snapshot])), [fundamentals])
  const selectedStocks = selectedStockIds.flatMap((id) => {
    const stock = stocksById.get(id)
    return stock ? [stock] : []
  })
  const availableStocks = stocks.filter((stock) => !selectedStockIds.includes(stock.id) && matchesStockQuery(stock, query.trim()))
  const canAddMore = selectedStockIds.length < MAX_COMPANIES

  const addStock = (stockId: string) => {
    if (!selectedStockIds.includes(stockId) && canAddMore) setSelectedStockIds([...selectedStockIds, stockId])
  }

  const removeStock = (stockId: string) => {
    setSelectedStockIds(selectedStockIds.filter((id) => id !== stockId))
  }

  const handleSave = () => {
    const name = comparisonName.trim() || selectedStocks.map((stock) => stock.symbol).join(" vs ")
    saveComparison(name)
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Research workspace</p>
        <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Compare stocks</h1>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">Review a small peer group side by side. Compare periods and definitions before drawing conclusions.</p>
      </header>

      <IllustrativeAlert title="Illustrative comparison data">Every figure here is sample data for product demonstration, not a verified company filing or current market statistic. No ranking or investment recommendation is implied.</IllustrativeAlert>

      <section aria-labelledby="company-selection-title" className="rounded-xl border border-border/80 bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="company-selection-title" className="text-sm font-semibold text-foreground">Peer group</h2>
            <p className="mt-1 text-[11px] text-muted-foreground">Choose 2–{MAX_COMPANIES} sample companies to compare.</p>
          </div>
          <div className="w-full sm:max-w-sm">
            <label htmlFor="comparison-company-search" className="sr-only">Search companies to add</label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="comparison-company-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search companies to add" className="h-9 pl-9 text-xs" disabled={!canAddMore || !hasHydrated} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" aria-live="polite">
          {selectedStocks.map((stock) => (
            <span key={stock.id} className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
              <span className="text-[11px] font-semibold text-foreground">{stock.symbol}</span>
              <span className="max-w-32 truncate text-[10px] text-muted-foreground">{stock.name}</span>
              <button type="button" onClick={() => removeStock(stock.id)} className="rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label={`Remove ${stock.name} from comparison`}>
                <X aria-hidden="true" className="size-3.5" />
              </button>
            </span>
          ))}
          {selectedStocks.length === 0 && <p className="text-xs text-muted-foreground">Add at least two companies to begin comparing.</p>}
        </div>

        {query.trim() && canAddMore && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {availableStocks.slice(0, 6).map((stock) => (
              <button key={stock.id} type="button" onClick={() => addStock(stock.id)} className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-border/80 px-3 py-2.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <span className="min-w-0"><span className="block truncate text-xs font-medium text-foreground">{stock.name}</span><span className="mt-0.5 block text-[10px] text-muted-foreground">{stock.symbol} · {stock.sector}</span></span>
                <Plus aria-hidden="true" className="size-4 shrink-0 text-brand" />
              </button>
            ))}
            {availableStocks.length === 0 && <p className="text-xs text-muted-foreground">No sample companies match that search.</p>}
          </div>
        )}
        {!canAddMore && <p className="mt-2 text-[10px] text-muted-foreground">Maximum of {MAX_COMPANIES} companies reached.</p>}
      </section>

      <section aria-labelledby="comparison-table-title" className="overflow-hidden rounded-xl border border-border/80 bg-card">
        <div className="flex flex-col gap-3 border-b border-border/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <div className="flex flex-wrap items-center gap-2"><h2 id="comparison-table-title" className="text-sm font-semibold text-foreground">Fundamental snapshot</h2><Badge variant="secondary">Sample · FY 2025</Badge></div>
            <p className="mt-1 text-[10px] text-muted-foreground">₹ crore unless noted · period ending 31 Mar 2025 · no data is ranked</p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="comparison-name" className="sr-only">Name this comparison</label>
            <Input id="comparison-name" value={comparisonName} onChange={(event) => setComparisonName(event.target.value)} maxLength={60} placeholder="Name this comparison" className="h-8 w-40 text-xs sm:w-48" />
            <Button size="sm" variant="outline" onClick={handleSave} disabled={!hasHydrated || selectedStocks.length < 2}>
              <BookmarkPlus aria-hidden="true" data-icon="inline-start" />Save
            </Button>
          </div>
        </div>

        {!hasHydrated ? (
          <div className="px-5 py-12 text-center text-xs text-muted-foreground">Loading your comparison…</div>
        ) : selectedStocks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border/70 bg-muted/30">
                  <th scope="col" className="sticky left-0 z-10 min-w-40 bg-muted/30 px-4 py-3 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Metric</th>
                  {selectedStocks.map((stock) => (
                    <th key={stock.id} scope="col" className="min-w-36 px-4 py-3 align-top">
                      <Link href={`/stocks/${encodeURIComponent(stock.symbol)}`} className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                        <span className="block text-xs font-semibold text-foreground">{stock.symbol}</span>
                        <span className="mt-0.5 block truncate text-[10px] font-normal text-muted-foreground">{stock.name}</span>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {metrics.map((metric, index) => (
                  <tr key={metric.key} className={cn("border-b border-border/60 last:border-b-0", index % 2 === 1 && "bg-muted/15")}>
                    <th scope="row" className={cn("sticky left-0 z-10 bg-card px-4 py-3 text-xs font-medium text-foreground", index % 2 === 1 && "bg-muted/15")}>
                      <span className="block">{metric.label}</span><span className="mt-0.5 block text-[10px] font-normal text-muted-foreground">{metric.unit}</span>
                    </th>
                    {selectedStocks.map((stock) => {
                      const snapshot = fundamentalsById.get(stock.id)
                      const value = snapshot?.[metric.key] ?? null
                      return <td key={stock.id} className="px-4 py-3 text-xs tabular-nums text-foreground">{formatMetric(value, metric.format)}</td>
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={Search} title="Choose companies to compare" description="Add two or more companies above to see their sample fundamentals side by side." className="min-h-56 border-0" />
        )}
        <div className="border-t border-border/70 px-4 py-2.5 text-[10px] text-muted-foreground sm:px-5">Source: Illustrative fundamentals dataset · values are not sourced from company reports.</div>
      </section>

      <section aria-labelledby="saved-comparisons-title" className="rounded-xl border border-border/80 bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3.5 sm:px-5">
          <div><h2 id="saved-comparisons-title" className="text-sm font-semibold text-foreground">Saved comparisons</h2><p className="mt-1 text-[10px] text-muted-foreground">Stored in this browser for this demo.</p></div>
          {savedComparisons.length > 0 && <Badge variant="secondary">{savedComparisons.length}</Badge>}
        </div>
        {savedComparisons.length > 0 ? (
          <ul className="divide-y divide-border/70">
            {savedComparisons.map((comparison) => {
              const symbols = comparison.stockIds.map((id) => stocksById.get(id)?.symbol).filter(Boolean)
              return (
                <li key={comparison.id} className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-foreground">{comparison.name}</p><p className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground"><span>{symbols.join(" · ")}</span><span aria-hidden="true">·</span><SavedAt date={comparison.savedAt} /></p></div>
                  <Button size="sm" variant="outline" onClick={() => loadComparison(comparison.stockIds)}><Check aria-hidden="true" data-icon="inline-start" />Load</Button>
                  <Button size="icon-sm" variant="ghost" aria-label={`Delete saved comparison ${comparison.name}`} onClick={() => deleteSavedComparison(comparison.id)}><Trash2 aria-hidden="true" /></Button>
                </li>
              )
            })}
          </ul>
        ) : (
          <EmptyState icon={BookmarkPlus} title="No saved comparisons" description="Save a peer group to return to it later." className="min-h-40 border-0" />
        )}
      </section>
    </div>
  )
}
