import { StockComparisonWorkspace } from "@/components/dashboard/stock-comparison-workspace"
import { getFundamentalSnapshots, getStocks } from "@/services"

export const metadata = { title: "Compare stocks" }

export default async function ComparePage() {
  const [stocks, fundamentals] = await Promise.all([getStocks(), getFundamentalSnapshots()])
  return <StockComparisonWorkspace stocks={stocks} fundamentals={fundamentals} />
}
