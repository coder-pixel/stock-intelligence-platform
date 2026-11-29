"use client"

import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import type { MarketIndex } from "@/types/domain"
import { cn } from "@/lib/utils"
import { formatIndexValue, formatPercent, formatSigned } from "@/lib/formatters/market"

export function MarketIndexCard({ index }: { index: MarketIndex }) {
  const isPositive = index.changePercent >= 0
  const color = isPositive ? "var(--positive)" : "var(--negative)"
  const chartData = index.series.map((value, position) => ({ position, value }))
  const gradientId = `index-${index.id}`

  return (
    <article className="min-w-0 rounded-xl border border-border/80 bg-card p-4 shadow-[0_1px_2px_rgba(20,36,54,0.025)] sm:p-5" aria-label={`${index.name}: ${formatIndexValue(index.value)}, ${formatPercent(index.changePercent)}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground">{index.name}</p>
          <p className="mt-2 truncate text-[22px] font-semibold tracking-[-0.04em] text-foreground sm:text-[24px]">{formatIndexValue(index.value)}</p>
          <p className={cn("mt-1 flex items-center gap-1 text-[11px] font-medium tabular-nums", isPositive ? "text-positive" : "text-negative")}>
            {isPositive ? <ArrowUpRight size={13} aria-hidden="true" /> : <ArrowDownRight size={13} aria-hidden="true" />}
            <span>{formatSigned(index.change)} ({formatPercent(index.changePercent)})</span>
          </p>
        </div>
        <div className="h-12 w-[82px] shrink-0 sm:w-[96px]" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 0, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.18} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke={color} strokeWidth={1.7} fill={`url(#${gradientId})`} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-[10px] text-muted-foreground">
        <span>Illustrative close</span>
        <span>{index.symbol}</span>
      </div>
    </article>
  )
}
