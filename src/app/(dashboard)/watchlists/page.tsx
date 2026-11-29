import { WatchlistWorkspace } from "@/features/watchlists/components/watchlist-workspace"
import { getDefaultWatchlists, getIntelligenceItems, getStocks } from "@/services"

export const metadata = { title: "My watchlists" }

interface WatchlistsPageProps {
  searchParams: Promise<{ list?: string | string[] }>
}

export default async function WatchlistsPage({ searchParams }: WatchlistsPageProps) {
  const [{ list }, stocks, intelligence] = await Promise.all([searchParams, getStocks(), getIntelligenceItems()])
  const selectedListId = Array.isArray(list) ? list[0] : list
  return <WatchlistWorkspace key={selectedListId ?? "all-lists"} initialWatchlists={getDefaultWatchlists()} stocks={stocks} intelligence={intelligence} selectedListId={selectedListId} />
}
