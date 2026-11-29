"use client"

import Link from "next/link"
import { ArrowUpRight, ChevronRight, ListFilter } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { SectionHeading } from "@/components/layout/section-heading"
import { CreateWatchlistDialog } from "@/features/watchlists/components/create-watchlist-dialog"
import { useWatchlistStore } from "@/stores/watchlist-store"
import type { Stock, Watchlist } from "@/types/domain"
import { EmptyState } from "@/components/layout/empty-state"

interface WatchlistOverviewProps {
  initialWatchlists: Watchlist[]
  stocks: Stock[]
}

export function WatchlistOverview({ initialWatchlists, stocks }: WatchlistOverviewProps) {
  const storedWatchlists = useWatchlistStore((state) => state.watchlists)
  const hasHydrated = useWatchlistStore((state) => state.hasHydrated)
  const watchlists = hasHydrated ? storedWatchlists : initialWatchlists
  const stockById = new Map(stocks.map((stock) => [stock.id, stock]))

  return (
    <section aria-labelledby="watchlists-heading">
      <SectionHeading
        id="watchlists-heading"
        title="Your watchlists"
        description="Keep the companies you follow close at hand."
        action={<CreateWatchlistDialog />}
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {watchlists.slice(0, 3).map((watchlist) => {
          const members = watchlist.stockIds.map((id) => stockById.get(id)).filter((stock): stock is Stock => Boolean(stock))
          return (
            <Link
              key={watchlist.id}
              href={`/watchlists?list=${encodeURIComponent(watchlist.id)}`}
              className="group rounded-xl border border-border/80 bg-card p-4 shadow-[0_1px_2px_rgba(20,36,54,0.025)] transition-all hover:border-brand/30 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                    <ListFilter size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-foreground">{watchlist.name}</span>
                    <span className="mt-0.5 block text-[10px] text-muted-foreground">{watchlist.stockIds.length} {watchlist.stockIds.length === 1 ? "company" : "companies"}</span>
                  </span>
                </div>
                <ChevronRight size={15} className="mt-1 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
              <p className="mt-3 truncate text-[11px] text-muted-foreground">{watchlist.description}</p>
              <div className="mt-3 flex min-h-6 items-center gap-1.5" aria-label="Companies in this watchlist">
                {members.slice(0, 4).map((stock) => (
                  <span key={stock.id} className="rounded-md bg-muted px-2 py-1 text-[9px] font-medium text-muted-foreground">{stock.symbol}</span>
                ))}
                {members.length > 4 && <span className="text-[9px] text-muted-foreground">+{members.length - 4}</span>}
                {members.length === 0 && <span className="text-[10px] text-muted-foreground">Add a company to get started</span>}
              </div>
            </Link>
          )
        })}
        {watchlists.length === 0 && <EmptyState icon={ListFilter} title="Start with a watchlist" description="Create a list to organize companies you want to follow." action={<CreateWatchlistDialog />} className="min-h-40 px-4 sm:col-span-2 xl:col-span-3" />}
      </div>
      {watchlists.length > 3 && (
        <Link href="/watchlists" className={buttonVariants({ variant: "link", size: "sm", className: "mt-2 h-8 px-0 text-xs text-muted-foreground" })}>
          View all lists <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </Link>
      )}
    </section>
  )
}
