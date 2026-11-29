export type Exchange = "NSE" | "BSE"
export type SourceType = "official" | "media"
export type Importance = "critical" | "high" | "medium" | "low"
export type IntelligenceCategory =
  | "Results"
  | "Corporate action"
  | "Regulation"
  | "Management"
  | "Contracts"
  | "Industry news"
  | "Operations"
  | "Litigation"
  | "Supply chain"
  | "Macroeconomic"
export type RelationshipTag =
  | "Direct"
  | "Regulatory"
  | "Sector"
  | "Competitor"
  | "Supply chain"
  | "Macroeconomic"

export interface StockListing {
  id: string
  symbol: string
  exchange: Exchange
  isin: string | null
  exchangeInstrumentId: string | null
  currency: "INR"
}

export interface Stock {
  id: string
  name: string
  sector: string
  listings: StockListing[]
  symbol: string
  exchange: Exchange
  price: number
  change: number
  changePercent: number
  marketCap: string
  color: string
  sparkline: number[]
  updatedAt: string
}

export interface MarketIndex {
  id: string
  name: string
  symbol: string
  value: number
  change: number
  changePercent: number
  series: number[]
  updatedAt: string
}

export interface Watchlist {
  id: string
  name: string
  description: string
  stockIds: string[]
  updatedAt: string
}

export interface IntelligenceItem {
  id: string
  companyIds: string[]
  title: string
  summary: string
  category: IntelligenceCategory
  relationship: RelationshipTag
  relationships?: RelationshipTag[]
  importance: Importance
  sourceName: string
  sourceType: SourceType
  additionalSources?: { name: string; type: SourceType; url: string }[]
  publishedAt: string
  eventDate?: string
  tags?: string[]
  originalUrl: string | null
  isSample: true
}

export interface CorporateEvent {
  id: string
  companyId: string
  title: string
  type: "Earnings" | "Corporate action" | "Investor event"
  date: string
  sourceName: string
  isSample: true
}

export interface FundamentalSnapshot {
  companyId: string
  periodLabel: string
  periodEnd: string
  revenueCrore: number | null
  revenueGrowthPercent: number | null
  netProfitCrore: number | null
  profitMarginPercent: number | null
  earningsPerShare: number | null
  priceToEarnings: number | null
  returnOnEquityPercent: number | null
  debtToEquity: number | null
  sourceName: string
  isSample: true
}

export interface OverviewData {
  indices: MarketIndex[]
  stocks: Stock[]
  watchlists: Watchlist[]
  intelligence: IntelligenceItem[]
  events: CorporateEvent[]
  asOf: string
  dataMode: "illustrative"
}
