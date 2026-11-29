"use client"

import Link from "next/link"
import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { ArrowLeft, ArrowDownRight, ArrowUpRight, Building2, CalendarDays } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { AddStockToWatchlistButton } from "@/components/dashboard/add-stock-to-watchlist-button"
import { IntelligenceFeed } from "@/components/dashboard/intelligence-feed"
import { formatCurrency, formatDateLabel, formatPercent, formatSigned } from "@/lib/formatters/market"
import type { IntelligenceItem, Stock } from "@/types/domain"
import { cn } from "@/lib/utils"
import { IllustrativeAlert } from "@/components/layout/illustrative-alert"

interface StockProfileProps {
  stock: Stock
  intelligence: IntelligenceItem[]
}

export function StockProfile({ stock, intelligence }: StockProfileProps) {
  const positive = stock.changePercent >= 0
  const color = positive ? "var(--positive)" : "var(--negative)"
  const series = stock.sparkline.map((value, index) => ({ index, value }))

  return (
    <div className="flex flex-col gap-7">
      <div>
        <Link href="/stocks" className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 mb-4 h-8 text-xs text-muted-foreground" })}><ArrowLeft data-icon="inline-start" aria-hidden="true" />Back to directory</Link>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-sm font-semibold text-accent-foreground">{stock.symbol.slice(0, 2)}</span>
            <div className="min-w-0"><p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">{stock.exchange} · {stock.sector}</p><h1 className="text-[24px] font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-[30px]">{stock.name}</h1><p className="mt-1 text-xs text-muted-foreground">{stock.symbol} · {stock.marketCap} illustrative market capitalization</p></div>
          </div>
          <AddStockToWatchlistButton stock={stock} />
        </div>
      </div>

      <IllustrativeAlert title="Sample company information">Illustrative profile and closing figures · {formatDateLabel(stock.updatedAt, { day: "numeric", month: "long", year: "numeric" })}. Not live or verified market information.</IllustrativeAlert>

      <section className="grid gap-3 md:grid-cols-[minmax(0,1.45fr)_minmax(260px,.8fr)]" aria-label="Illustrative price summary">
        <article className="rounded-xl border border-border/80 bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-[11px] text-muted-foreground">Illustrative closing price</p><p className="mt-1.5 text-[32px] font-semibold tracking-[-0.05em] text-foreground">{formatCurrency(stock.price)}</p><p className={cn("mt-1 flex items-center gap-1 text-xs font-medium tabular-nums", positive ? "text-positive" : "text-negative")}>{positive ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowDownRight size={14} aria-hidden="true" />}{formatCurrency(Math.abs(stock.change))} ({formatPercent(stock.changePercent)})</p></div>
            <span className="rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground">Sample series · 9 points</span>
          </div>
          <div className="mt-5 h-40 w-full" role="img" aria-label={`Illustrative stock price trend for ${stock.name}`}>
            <ResponsiveContainer width="100%" height="100%"><AreaChart data={series} margin={{ top: 8, right: 2, bottom: 0, left: 2 }}><defs><linearGradient id={`stock-${stock.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.18} /><stop offset="100%" stopColor={color} stopOpacity={0} /></linearGradient></defs><Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#stock-${stock.id})`} isAnimationActive={false} /></AreaChart></ResponsiveContainer>
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">Illustrative shape only. No historical exchange prices are provided.</p>
        </article>
        <article className="rounded-xl border border-border/80 bg-card p-5">
          <div className="flex items-center gap-2"><Building2 size={15} className="text-brand" aria-hidden="true" /><h2 className="text-[13px] font-semibold text-foreground">Company snapshot</h2></div>
          <dl className="mt-4 divide-y divide-border/70">
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Sector</dt><dd className="text-right font-medium text-foreground">{stock.sector}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Market capitalization</dt><dd className="text-right font-medium text-foreground">{stock.marketCap} · sample</dd></div>
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Exchange</dt><dd className="text-right font-medium text-foreground">{stock.exchange}</dd></div>
            <div className="flex justify-between gap-3 py-3 text-xs"><dt className="text-muted-foreground">Sample price move</dt><dd className={cn("text-right font-medium", positive ? "text-positive" : "text-negative")}>{formatSigned(stock.changePercent)}%</dd></div>
          </dl>
          <p className="mt-2 flex items-center gap-1.5 text-[10px] leading-relaxed text-muted-foreground"><CalendarDays size={12} aria-hidden="true" /> Profile facts are example content only.</p>
        </article>
      </section>

      <IntelligenceFeed items={intelligence} stocks={[stock]} limit={intelligence.length} />
    </div>
  )
}
