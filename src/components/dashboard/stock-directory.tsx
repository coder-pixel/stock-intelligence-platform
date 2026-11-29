"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowDownRight, ArrowUpRight, Search, SearchX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { AddStockToWatchlistButton } from "@/components/dashboard/add-stock-to-watchlist-button"
import { formatCurrency, formatPercent } from "@/lib/formatters/market"
import type { Stock } from "@/types/domain"
import { matchesStockQuery } from "@/services"
import { cn } from "@/lib/utils"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"
import { EmptyState } from "@/components/layout/empty-state"

export function StockDirectory({ stocks }: { stocks: Stock[] }) {
  const [query, setQuery] = useState("")
  const [sector, setSector] = useState("all")
  const sectors = useMemo(() => Array.from(new Set(stocks.map((stock) => stock.sector))).sort(), [stocks])
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return stocks.filter((stock) => {
      const matchesQuery = matchesStockQuery(stock, term)
      return matchesQuery && (sector === "all" || stock.sector === sector)
    })
  }, [query, sector, stocks])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Company coverage</p>
        <h1 className="text-[27px] font-semibold tracking-[-0.04em] text-foreground sm:text-[32px]">Stock research</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">Explore the sample company directory and open a profile to organize your research.</p>
      </div>
      <IllustrativeAlert title="Illustrative company directory">This directory contains sample companies and closing figures. It is not live or a complete exchange listing.</IllustrativeAlert>
      <section aria-label="Sample company directory" className="overflow-hidden rounded-xl border border-border/80 bg-card">
        <div className="flex flex-col gap-3 border-b border-border/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div><h2 className="text-sm font-semibold text-foreground">Companies</h2><p className="mt-1 text-[10px] text-muted-foreground">{filtered.length} of {stocks.length} sample companies</p></div>
          <FieldGroup className="gap-2 sm:flex-row">
            <Field className="sm:w-64">
              <FieldLabel htmlFor="company-directory-search" className="sr-only">Search companies</FieldLabel>
              <div className="relative">
                <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input id="company-directory-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search companies" className="h-9 pl-9 text-xs" />
              </div>
            </Field>
            <Field className="sm:w-36">
              <FieldLabel htmlFor="sector-filter" className="sr-only">Filter by sector</FieldLabel>
              <select id="sector-filter" value={sector} onChange={(event) => setSector(event.target.value)} className="h-9 rounded-md border border-input bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="all">All sectors</option>
                {sectors.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </Field>
          </FieldGroup>
        </div>
        <div>
          {filtered.map((stock, index) => {
            const positive = stock.changePercent >= 0
            return (
              <div key={stock.id} className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3.5 sm:grid-cols-[minmax(220px,1.4fr)_minmax(130px,.7fr)_minmax(120px,.6fr)_auto] sm:gap-4 sm:px-5", index > 0 && "border-t border-border/70")}>
                <Link href={`/stocks/${encodeURIComponent(stock.symbol)}`} className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-semibold text-muted-foreground">{stock.symbol.slice(0, 2)}</span>
                  <span className="min-w-0"><span className="block truncate text-xs font-medium text-foreground">{stock.name}</span><span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{stock.symbol} · {stock.exchange} · {stock.sector}</span></span>
                </Link>
                <span className="hidden text-xs tabular-nums text-foreground sm:block">{formatCurrency(stock.price)}</span>
                <span className={cn("hidden items-center gap-1 text-[11px] tabular-nums sm:flex", positive ? "text-positive" : "text-negative")}>{positive ? <ArrowUpRight size={13} aria-hidden="true" /> : <ArrowDownRight size={13} aria-hidden="true" />}{formatPercent(stock.changePercent)}</span>
                <AddStockToWatchlistButton stock={stock} />
              </div>
            )
          })}
          {filtered.length === 0 && <EmptyState icon={SearchX} title="No matches" description="No sample companies match those filters." className="border-0 py-12" />}
        </div>
        <div className="border-t border-border/70 bg-muted/25 px-4 py-2 text-[10px] text-muted-foreground sm:px-5">Prices and changes are sample values only; company profiles are research organization scaffolds.</div>
      </section>
    </div>
  )
}
