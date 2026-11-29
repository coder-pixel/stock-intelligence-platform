import type { CorporateEvent, IntelligenceItem, MarketIndex, OverviewData, Stock, Watchlist } from "@/types/domain"

export interface MarketLensDataProvider {
  getOverview(): Promise<OverviewData>
  getStocks(): Promise<Stock[]>
  getStockByIdentifier(identifier: string): Promise<Stock | null>
  getMarketIndices(): Promise<MarketIndex[]>
  getIntelligenceItems(): Promise<IntelligenceItem[]>
  getCompanyIntelligence(companyId: string): Promise<IntelligenceItem[]>
  getCorporateEvents(): Promise<CorporateEvent[]>
  getDefaultWatchlists(): Watchlist[]
}
