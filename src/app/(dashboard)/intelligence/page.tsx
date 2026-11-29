import { IntelligenceWorkspace } from "@/components/dashboard/intelligence-workspace"
import { getDefaultWatchlists, getIntelligenceItems, getStocks } from "@/services"

export const metadata = { title: "Market intelligence" }

export default async function IntelligencePage() {
  const [items, stocks, initialWatchlists] = await Promise.all([getIntelligenceItems(), getStocks(), getDefaultWatchlists()])
  return <IntelligenceWorkspace items={items} stocks={stocks} initialWatchlists={initialWatchlists} />
}
