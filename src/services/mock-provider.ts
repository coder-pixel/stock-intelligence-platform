import { mockEvents } from "@/data/mock/events"
import { mockFundamentalSnapshots } from "@/data/mock/fundamentals"
import { mockIntelligence } from "@/data/mock/intelligence"
import { mockMarketIndices, mockStocks } from "@/data/mock/market-data"
import { mockWatchlists } from "@/data/mock/watchlists"
import type { MarketLensDataProvider } from "@/services/contracts"

function prioritizePrimarySources<T extends { sourceType: "official" | "media"; publishedAt: string }>(items: T[]) {
  return [...items].sort((left, right) => {
    if (left.sourceType !== right.sourceType) return left.sourceType === "official" ? -1 : 1
    return Date.parse(right.publishedAt) - Date.parse(left.publishedAt)
  })
}

export const mockDataProvider: MarketLensDataProvider = {
  async getOverview() {
    return {
      indices: mockMarketIndices,
      stocks: mockStocks,
      watchlists: mockWatchlists,
      intelligence: mockIntelligence,
      events: mockEvents,
      asOf: "2026-11-27T15:30:00+05:30",
      dataMode: "illustrative",
    }
  },
  async getStocks() {
    return mockStocks
  },
  async getStockByIdentifier(identifier) {
    const normalized = identifier.trim().toLowerCase()
    return mockStocks.find((stock) =>
      stock.id.toLowerCase() === normalized ||
      stock.name.toLowerCase() === normalized ||
      stock.listings.some((listing) => [listing.symbol, listing.isin, listing.exchangeInstrumentId].some((value) => value?.toLowerCase() === normalized))
    ) ?? null
  },
  async getMarketIndices() {
    return mockMarketIndices
  },
  async getIntelligenceItems() {
    return prioritizePrimarySources(mockIntelligence)
  },
  async getCompanyIntelligence(companyId) {
    return prioritizePrimarySources(mockIntelligence.filter((item) => item.companyIds.includes(companyId)))
  },
  async getCorporateEvents() {
    return mockEvents
  },
  async getFundamentalSnapshots() {
    return mockFundamentalSnapshots
  },
  getDefaultWatchlists() {
    return mockWatchlists.map((watchlist) => ({ ...watchlist, stockIds: [...watchlist.stockIds] }))
  },
}
