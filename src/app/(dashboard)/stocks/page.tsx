import { StockDirectory } from "@/components/dashboard/stock-directory"
import { getStocks } from "@/services"

export const metadata = { title: "Stock research" }

export default async function StocksPage() {
  const stocks = await getStocks()
  return <StockDirectory stocks={stocks} />
}
