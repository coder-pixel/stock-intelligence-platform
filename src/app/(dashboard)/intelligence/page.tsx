import { IntelligenceWorkspace } from "@/components/dashboard/intelligence-workspace"
import { getIntelligenceItems, getStocks } from "@/services"

export const metadata = { title: "Market intelligence" }

export default async function IntelligencePage() {
  const [items, stocks] = await Promise.all([getIntelligenceItems(), getStocks()])
  return <IntelligenceWorkspace items={items} stocks={stocks} />
}
