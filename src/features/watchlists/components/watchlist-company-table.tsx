import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, ExternalLink, ListFilter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatPercent } from "@/lib/formatters/market"
import type { Stock } from "@/types/domain"
import { cn } from "@/lib/utils"
import { EmptyState } from "@/components/layout/empty-state"

interface WatchlistCompanyTableProps {
  stocks: Stock[]
  onRemove: (stockId: string) => void
}

export function WatchlistCompanyTable({ stocks, onRemove }: WatchlistCompanyTableProps) {
  if (stocks.length === 0) {
    return <EmptyState icon={ListFilter} title="This list is ready for companies" description="Add companies from the sample directory to keep their research together." className="min-h-64 rounded-xl px-5" />
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
      <div className="hidden grid-cols-[minmax(230px,1.5fr)_minmax(130px,0.8fr)_minmax(120px,0.7fr)_44px] gap-4 border-b border-border/80 bg-muted/35 px-5 py-3 text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:grid">
        <span>Company</span><span>Last price · sample</span><span>Change · sample</span><span className="sr-only">Actions</span>
      </div>
      {stocks.map((stock, index) => {
        const positive = stock.changePercent >= 0
        return (
          <div key={stock.id} className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-3.5 sm:grid-cols-[minmax(230px,1.5fr)_minmax(130px,0.8fr)_minmax(120px,0.7fr)_44px] sm:gap-4 sm:px-5", index > 0 && "border-t border-border/70")}>
            <Link href={`/stocks/${encodeURIComponent(stock.symbol)}`} className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-semibold text-muted-foreground">{stock.symbol.slice(0, 2)}</span>
              <span className="min-w-0"><span className="block truncate text-xs font-medium text-foreground">{stock.name}</span><span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">{stock.symbol}<span aria-hidden="true">·</span>{stock.exchange}<span className="hidden md:inline" aria-hidden="true">·</span><span className="hidden truncate md:inline">{stock.sector}</span></span></span>
              <ExternalLink size={12} className="ml-auto shrink-0 text-muted-foreground/50" aria-hidden="true" />
            </Link>
            <span className="text-right sm:text-left"><span className="block text-xs font-medium tabular-nums text-foreground">{formatCurrency(stock.price)}</span><span className="mt-0.5 block text-[9px] text-muted-foreground sm:hidden">Last price · sample</span></span>
            <span className={cn("hidden text-xs tabular-nums sm:flex sm:items-center sm:gap-1", positive ? "text-positive" : "text-negative")}>{positive ? <ArrowUpRight size={13} aria-hidden="true" /> : <ArrowDownRight size={13} aria-hidden="true" />}{formatPercent(stock.changePercent)}</span>
            <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-negative" aria-label={`Remove ${stock.name} from watchlist`} onClick={() => onRemove(stock.id)}><X aria-hidden="true" /></Button>
          </div>
        )
      })}
      <div className="border-t border-border/70 bg-muted/25 px-4 py-2 text-[10px] text-muted-foreground sm:px-5">All displayed prices and changes are illustrative sample values.</div>
    </div>
  )
}
