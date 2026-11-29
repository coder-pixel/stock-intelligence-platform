import type { Stock } from "@/types/domain"

export function matchesStockQuery(stock: Stock, query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return true
  const searchableValues = [
    stock.name,
    stock.sector,
    ...stock.listings.flatMap((listing) => [listing.symbol, listing.exchange, listing.isin ?? "", listing.exchangeInstrumentId ?? ""]),
  ]
  return searchableValues.some((value) => value.toLowerCase().includes(normalized))
}

export function filterStockRecords(stocks: Stock[], query: string) {
  return stocks.filter((stock) => matchesStockQuery(stock, query))
}
