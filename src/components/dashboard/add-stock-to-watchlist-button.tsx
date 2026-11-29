"use client"

import Link from "next/link"
import { Check, ListPlus } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useWatchlistStore } from "@/stores/watchlist-store"
import type { Stock } from "@/types/domain"

export function AddStockToWatchlistButton({ stock }: { stock: Stock }) {
  const watchlists = useWatchlistStore((state) => state.watchlists)
  const hasHydrated = useWatchlistStore((state) => state.hasHydrated)
  const addStock = useWatchlistStore((state) => state.addStock)
  const isTracked = hasHydrated && watchlists.some((watchlist) => watchlist.stockIds.includes(stock.id))

  if (watchlists.length === 0) {
    return <Link href="/watchlists" className={buttonVariants({ variant: "outline", size: "sm", className: "h-8 text-[10px]" })}>Create list</Link>
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant={isTracked ? "secondary" : "outline"} size="sm" className="h-8 gap-1.5 px-2.5 text-[10px]" aria-label={isTracked ? `${stock.name} is on a watchlist` : `Add ${stock.name} to a watchlist`} />}>
        {isTracked ? <Check data-icon="inline-start" aria-hidden="true" /> : <ListPlus data-icon="inline-start" aria-hidden="true" />}
        <span className="hidden sm:inline">{isTracked ? "On a list" : "Add to list"}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        {watchlists.map((watchlist) => {
          const containsStock = watchlist.stockIds.includes(stock.id)
          return (
            <DropdownMenuItem key={watchlist.id} disabled={containsStock} onClick={() => addStock(watchlist.id, stock.id)}>
              {containsStock ? <Check aria-hidden="true" /> : <ListPlus aria-hidden="true" />}
              <span className="max-w-40 truncate">{watchlist.name}</span>
              {containsStock && <span className="ml-auto text-[10px] text-muted-foreground">Added</span>}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
